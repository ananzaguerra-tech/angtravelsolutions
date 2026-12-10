param(
    [string]$ContainerName = "ang-connect-local",
    [string]$LocalBaseUrl = "http://127.0.0.1:8088",
    [string]$WordPressBaseUrl = "https://angtravelsolutions.com.br"
)

$ErrorActionPreference = "SilentlyContinue"
$ProgressPreference = "SilentlyContinue"

function Get-HttpStatus {
    param([Parameter(Mandatory = $true)][string]$Url)

    try {
        $response = Invoke-WebRequest -Uri $Url -UseBasicParsing -MaximumRedirection 0 -TimeoutSec 15
        return [int]$response.StatusCode
    }
    catch {
        if ($_.Exception.Response) {
            return [int]$_.Exception.Response.StatusCode
        }
        return "ERROR"
    }
}

$container = docker inspect $ContainerName --format 'running={{.State.Running}}|restart_count={{.RestartCount}}|restart_policy={{.HostConfig.RestartPolicy.Name}}|started_at={{.State.StartedAt}}' 2>$null

$result = [ordered]@{
    schema_version = "1.0.0"
    checked_at = (Get-Date).ToString("o")
    host = $env:COMPUTERNAME
    docker_server_version = (docker version --format '{{.Server.Version}}' 2>$null)
    container = $ContainerName
    container_state = $container
    local_root_http = Get-HttpStatus "$LocalBaseUrl/"
    local_api_status_http = Get-HttpStatus "$LocalBaseUrl/api/status"
    robot_namespace_http = Get-HttpStatus "$WordPressBaseUrl/wp-json/ang-connect-robot/v1"
    robot_anonymous_status_http = Get-HttpStatus "$WordPressBaseUrl/wp-json/ang-connect-robot/v1/status"
    home_http = Get-HttpStatus "$WordPressBaseUrl/"
    quote_http = Get-HttpStatus "$WordPressBaseUrl/nova-cotacao/"
    console_http = Get-HttpStatus "$WordPressBaseUrl/console-cotacao-ang/"
    restricted_area_http = Get-HttpStatus "$WordPressBaseUrl/area-restrita/"
    token_read = $false
    authenticated_robot_test_run = $false
}

$result | ConvertTo-Json -Compress
