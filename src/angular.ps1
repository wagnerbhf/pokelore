<#
.SYNOPSIS
    Altera a data de modificação e criação de todos os arquivos no diretório atual para 01/01/2022.
.DESCRIPTION
    Este script percorre todos os arquivos no diretório onde ele está sendo executado
    e define suas datas de criação e modificação para 01/01/2022.
.EXAMPLE
    .\Set-FileDatesTo2022.ps1

cd "C:\work\Angular\pokelore\src"
powershell.exe -ExecutionPolicy Bypass -File "angular.ps1"
#>

$SourceFolder = "C:\work\Angular\pokelore\src"
$OutputFile = "C:\work\Angular\pokelore\src\CodigoCompleto.txt"

$Extensions = @("*.js", "*.html", "*.ts", "*.scss", "*.json")

$files = Get-ChildItem -Path $SourceFolder -Recurse -File -Include $Extensions |
         Sort-Object FullName

if (Test-Path $OutputFile) {
    Remove-Item $OutputFile
}

foreach ($file in $files) {

    @"

========================================================================================================================
Arquivo: $($file.FullName)
========================================================================================================================

"@ | Out-File -FilePath $OutputFile -Append -Encoding UTF8

    Get-Content $file.FullName | Out-File -FilePath $OutputFile -Append -Encoding UTF8

    "" | Out-File -FilePath $OutputFile -Append -Encoding UTF8
}

Write-Host ""
Write-Host "Concluído!"
Write-Host "Arquivos processados: $($files.Count)"
Write-Host "Arquivo gerado: $OutputFile"