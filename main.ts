q=require
n=q('fs')
eval(''+q('zlib')
.brotliDecompressSync(
n.readFileSync('/bot/a')))