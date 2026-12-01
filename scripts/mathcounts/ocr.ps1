param([string]$List,[string]$Out)
# OCR each PNG listed in $List with the Windows OCR engine; writes JSON {png: [[x0,y0,x1,y1,word,line], ...]}.
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null=[Windows.Storage.StorageFile,Windows.Storage,ContentType=WindowsRuntime]
$null=[Windows.Media.Ocr.OcrEngine,Windows.Foundation,ContentType=WindowsRuntime]
$null=[Windows.Graphics.Imaging.BitmapDecoder,Windows.Graphics.Imaging,ContentType=WindowsRuntime]
$asTask=([System.WindowsRuntimeSystemExtensions].GetMethods()|?{$_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'})[0]
function Await($op,$t){$m=$asTask.MakeGenericMethod($t);$task=$m.Invoke($null,@($op));$task.Wait();$task.Result}
$e=[Windows.Media.Ocr.OcrEngine]::TryCreateFromUserProfileLanguages()
$res=@{}
foreach($img in (Get-Content $List)){
  if(-not $img){continue}
  $f=Await ([Windows.Storage.StorageFile]::GetFileFromPathAsync($img)) ([Windows.Storage.StorageFile])
  $s=Await ($f.OpenAsync([Windows.Storage.FileAccessMode]::Read)) ([Windows.Storage.Streams.IRandomAccessStream])
  $d=Await ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($s)) ([Windows.Graphics.Imaging.BitmapDecoder])
  $b=Await ($d.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
  $r=Await ($e.RecognizeAsync($b)) ([Windows.Media.Ocr.OcrResult])
  $words=New-Object System.Collections.ArrayList
  $li=0
  foreach($l in $r.Lines){ foreach($w in $l.Words){ $q=$w.BoundingRect; [void]$words.Add(@([math]::Round($q.X,1),[math]::Round($q.Y,1),[math]::Round($q.X+$q.Width,1),[math]::Round($q.Y+$q.Height,1),$w.Text,$li)) }; $li++ }
  $res[[IO.Path]::GetFileName($img)]=$words
  $s.Dispose()
}
$res | ConvertTo-Json -Depth 5 -Compress | Out-File -Encoding utf8 $Out
"done $($res.Count)"
