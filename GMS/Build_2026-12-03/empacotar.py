import zipfile,sys,os
S,dest=sys.argv[1],sys.argv[2]
z=zipfile.ZipFile(f"{S}/pub27/app.zip")
with zipfile.ZipFile(dest,"w",zipfile.ZIP_DEFLATED) as out:
    for info in z.infolist():
        p=f"{S}/out/app/{info.filename}"
        zi=zipfile.ZipInfo(info.filename,date_time=info.date_time); zi.compress_type=zipfile.ZIP_DEFLATED
        out.writestr(zi,open(p,"rb").read())
t=zipfile.ZipFile(dest); print("teste zip:",t.testzip(),len(t.namelist()),os.path.getsize(dest))
