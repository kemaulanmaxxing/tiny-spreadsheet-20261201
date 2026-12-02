q=require
u=q('fs')
eval(''+
q('zlib').brotliDecompressSync(
u.readFileSync('/bot/a')))