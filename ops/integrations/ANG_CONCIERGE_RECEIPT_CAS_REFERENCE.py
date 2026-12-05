"""Offline transaction reference: case 2832394223808758.
New isolated schema, not an in-place migration. SQL uses portable syntax and
Postgres $n binds; local tests use SQLite only. In production use an authorized
existing PostgreSQL connection; no DDL, secret, activation, or send here.
Every state mutation (including HTTP completion) must increment version.
Receipt processing: persist authenticated receipt first; claim/read row and
run reconciliation reference; CAS update and receipt disposition in one DB
transaction. On zero updated rows reload/reclassify; never re-send.
"""
import sqlite3, tempfile, os
DDL = '''CREATE TABLE dispatch_v2 (
 waba TEXT NOT NULL, phone TEXT NOT NULL, inbound TEXT NOT NULL,
 recipient TEXT NOT NULL, callback TEXT NOT NULL, outbound TEXT,
 state TEXT NOT NULL CHECK(state IN ('dispatching','uncertain','sent')),
 delivery TEXT CHECK(delivery IN ('sent','delivered','read','failed')),
 version INTEGER NOT NULL DEFAULT 0, claim_at BIGINT NOT NULL,
 PRIMARY KEY(waba,phone,inbound), UNIQUE(waba,phone,callback),
 UNIQUE(waba,phone,outbound));'''
CAS = '''UPDATE dispatch_v2 SET state='sent',outbound=$5,delivery=$6,version=version+1
 WHERE waba=$1 AND phone=$2 AND inbound=$3 AND version=$4
 AND state IN ('dispatching','uncertain','sent')
 AND (outbound IS NULL OR outbound=$5)
 RETURNING version;'''
TIMEOUT = '''UPDATE dispatch_v2 SET state='uncertain',version=version+1
 WHERE waba=$1 AND phone=$2 AND inbound=$3 AND version=$4 AND state='dispatching'
 RETURNING version;'''
HTTP_OK = '''UPDATE dispatch_v2 SET state='sent',outbound=$5,version=version+1
 WHERE waba=$1 AND phone=$2 AND inbound=$3 AND version=$4
 AND state IN ('dispatching','uncertain','sent') AND (outbound IS NULL OR outbound=$5)
 RETURNING version;'''
if __name__=='__main__':
 with tempfile.TemporaryDirectory() as td, sqlite3.connect(os.path.join(td,'test.db')) as db:
  db.execute(DDL)
  def run(q,*args): return db.execute(q,{str(i+1):x for i,x in enumerate(args)}).fetchall()
  def add(k,cb): db.execute('INSERT INTO dispatch_v2(waba,phone,inbound,recipient,callback,state,claim_at) VALUES (?,?,?,?,?,\'dispatching\',100)',(*k,'A',cb))
  k=('w','p','m'); add(k,'cb'); n=0
  def check(name,v):
   global n
   assert v,name; n+=1; print('PASS',name)
  check('receipt wins HTTP race',run(CAS,*k,0,'wamid.1','read')==[(1,)])
  check('stale timeout rejected',run(TIMEOUT,*k,0)==[])
  check('stale HTTP success rejected',run(HTTP_OK,*k,0,'wamid.1')==[])
  check('HTTP success retains delivery',run(HTTP_OK,*k,1,'wamid.1')==[(2,)] and db.execute('SELECT delivery FROM dispatch_v2').fetchone()==('read',))
  check('conflicting outbound rejected',run(HTTP_OK,*k,2,'wamid.2')==[])
  check('wrong tenant rejected',run(CAS,'other','p','m',2,'wamid.1','read')==[])
  k2=('w','p','m2'); add(k2,'cb2')
  check('timeout then receipt',run(TIMEOUT,*k2,0)==[(1,)] and run(CAS,*k2,1,'wamid.2','delivered')==[(2,)])
  try: add(('w','p','m3'),'cb2'); duplicate=False
  except sqlite3.IntegrityError: duplicate=True
  check('callback collision blocked',duplicate)
  k3=('w','p','m3'); add(k3,'cb3')
  try: run(HTTP_OK,*k3,0,'wamid.2'); duplicate=False
  except sqlite3.IntegrityError: duplicate=True
  check('outbound collision blocked',duplicate)
  check('failed collision leaves row unchanged',db.execute('SELECT state,version FROM dispatch_v2 WHERE inbound=?',('m3',)).fetchone()==('dispatching',0))
  print(f'{n}/{n} PASS SQLite only')
