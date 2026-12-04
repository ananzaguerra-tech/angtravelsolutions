"""Offline durable inbox/outbox reference; case 2832394223808758.
SQL targets PostgreSQL parameter syntax; tests use SQLite, not production.
Only enqueue HMAC-validated, tenant-filtered messages. Commit all batch
inserts before HTTP 200, including duplicates (no rows returned is valid).
Use n8n Postgres Execute Query with bound params, not interpolation.
A worker polls queued/ready keys; only returned rows may progress.
Use original sender from dispatch claim; disable automatic HTTP send retries.
On timeout or ambiguous send, mark uncertain; stale dispatching must also
be reconciled, never auto-reset. Stale processing needs explicit recovery.
Sent means API accepted with outbound wamid, not delivery. Match subsequent
status webhooks separately. No exactly-once external delivery guarantee.
Before deployment: confirm existing authorized PostgreSQL, test concurrent
transactions there, secure access/retention for personal data, verify
whole-batch commit/ACK and recovery. No live DDL or credential changes.
Docs: https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.postgres/
https://www.postgresql.org/docs/15/sql-insert.html
"""
import sqlite3, tempfile, os, concurrent.futures
DDL='''CREATE TABLE ang_concierge_inbox_v1 (
 waba TEXT NOT NULL, phone TEXT NOT NULL, wamid TEXT NOT NULL,
 sender TEXT NOT NULL, body TEXT NOT NULL,
 state TEXT NOT NULL DEFAULT 'queued' CHECK (state IN ('queued','processing','ready','dispatching','sent','uncertain')),
 reply TEXT, outbound_wamid TEXT,
 updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 PRIMARY KEY (waba,phone,wamid)
);'''
Q='''INSERT INTO ang_concierge_inbox_v1 (waba,phone,wamid,sender,body) VALUES ($1,$2,$3,$4,$5) ON CONFLICT (waba,phone,wamid) DO NOTHING RETURNING wamid;'''
C='''UPDATE ang_concierge_inbox_v1 SET state='processing',updated_at=CURRENT_TIMESTAMP WHERE waba=$1 AND phone=$2 AND wamid=$3 AND state='queued' RETURNING sender,body;'''
R='''UPDATE ang_concierge_inbox_v1 SET state='ready',reply=$4,updated_at=CURRENT_TIMESTAMP WHERE waba=$1 AND phone=$2 AND wamid=$3 AND state='processing' AND length(trim($4))>0 RETURNING wamid;'''
D='''UPDATE ang_concierge_inbox_v1 SET state='dispatching',updated_at=CURRENT_TIMESTAMP WHERE waba=$1 AND phone=$2 AND wamid=$3 AND state='ready' RETURNING sender,reply;'''
S='''UPDATE ang_concierge_inbox_v1 SET state='sent',outbound_wamid=$4,updated_at=CURRENT_TIMESTAMP WHERE waba=$1 AND phone=$2 AND wamid=$3 AND state='dispatching' AND length(trim($4))>0 RETURNING wamid;'''
U='''UPDATE ang_concierge_inbox_v1 SET state='uncertain',updated_at=CURRENT_TIMESTAMP WHERE waba=$1 AND phone=$2 AND wamid=$3 AND state='dispatching' RETURNING wamid;'''
if __name__ == '__main__':
 with tempfile.TemporaryDirectory() as td:
  p=os.path.join(td,'ledger.db')
  with sqlite3.connect(p) as db: db.execute(DDL)
  def run(q,*args):
   with sqlite3.connect(p,timeout=20) as db: return db.execute(q,{str(i+1):v for i,v in enumerate(args)}).fetchall()
  k=('w','p','m'); k2=('w','p','m2')
  def race(q,args):
   with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex: return list(ex.map(lambda _:run(q,*args),range(24)))
  tests=[]
  def check(name, b): assert b,name; tests.append(name); print('PASS',name)
  check('concurrent enqueue',sum(bool(x) for x in race(Q,k+('A','text')))==1)
  check('replay after reopen',run(Q,*k,'B','changed')==[])
  check('worker claim once',sum(bool(x) for x in race(C,k))==1)
  check('no premature dispatch',run(D,*k)==[])
  check('empty reply refused',run(R,*k,' ')==[])
  check('ready transition',run(R,*k,'answer')==[('m',)])
  wins=[x for x in race(D,k) if x]; check('single dispatch and original recipient',wins==[[('A','answer')]])
  check('ambiguous send isolated',run(U,*k)==[('m',)] and run(D,*k)==[] and run(S,*k,'out')==[])
  check('different message independent',run(Q,*k2,'B','second')==[('m2',)] and run(C,*k2)==[('B','second')] and run(R,*k2,'reply B')==[('m2',)] and run(D,*k2)==[('B','reply B')])
  check('sent finalization and no replay',run(S,*k2,'out2')==[('m2',)] and run(D,*k2)==[] and run(S,*k2,'other')==[])
  print(f'{len(tests)}/{len(tests)} PASS SQLite only; no PostgreSQL or production')
