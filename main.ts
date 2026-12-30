import a from'fs'
let{MAKEFUN_INPUT_DIR:I,MAKEFUN_OUTPUT_DIR:O}=process.env,[f]=a.readdirSync(I)
a.writeFileSync(O+'/'+f.slice(0,-2)+'out',a.readFileSync(I+'/'+f).map(b=>b^32*((b|32)>96&&(b|32)<123)))
