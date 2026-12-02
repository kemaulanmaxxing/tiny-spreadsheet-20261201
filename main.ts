let q=require
r=q('fs')
eval(''+q('zlib')
.brotliDecompressSync(
r.readFileSync(__dirname+'/a')))