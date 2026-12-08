import subprocess, json, sys
segs=[f"c{i:02d}" for i in range(1,14)]
means={}
for s in segs:
    out=subprocess.run(["ffmpeg","-v","error","-i",f"{s}.mp4","-vf","scale=1:1:flags=area","-f","rawvideo","-pix_fmt","rgb24","-"],capture_output=True).stdout
    n=len(out)//3; r=sum(out[0::3])/n; g=sum(out[1::3])/n; b=sum(out[2::3])/n
    means[s]=(r,g,b)
# target chroma: average of the rb/g ratios across all, nudged slightly warm
rg=sum(m[0]/m[1] for m in means.values())/len(means); bg=sum(m[2]/m[1] for m in means.values())/len(means)
for s,(r,g,b) in means.items():
    gr=(rg*g/r); gb=(bg*g/b)
    gr=1+(gr-1)*0.85; gb=1+(gb-1)*0.85   # 85% correction, keeps a little natural variation
    print(s, f"{r:.0f},{g:.0f},{b:.0f}", f"{gr:.3f} {gb:.3f}")
    subprocess.run(["ffmpeg","-v","error","-y","-i",f"{s}.mp4","-vf",f"colorchannelmixer=rr={gr:.4f}:bb={gb:.4f}","-c:v","libx264","-crf","16","-preset","medium",f"m_{s}.mp4"],check=True)
