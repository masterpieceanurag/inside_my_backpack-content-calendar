#!/bin/bash
set -e
SRC=${WORK:-.}/assets/IMG_6469.MOV
W=${WORK:-.}/build
cd "$W"
TM="zscale=tin=arib-std-b67:min=bt2020nc:pin=bt2020:t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p"
LOOK="scale=1080:1920:flags=lanczos,eq=brightness=0.03:contrast=1.04:saturation=1.12,colorbalance=rm=0.02:bm=-0.02"
# seg name, src start, src dur, speed, out dur
seg(){ ffmpeg -v error -y -ss $2 -t $3 -i "$SRC" -an -vf "$TM,$LOOK,setpts=(PTS-STARTPTS)/$4,fps=30" -t $5 -c:v libx264 -crf 16 -preset medium $1.mp4; }
seg s1 3.80 1.07 1 1.07     # floor POV, boot steps in and plants on beat 2
seg s2 7.00 1.02 1 1.02     # squat -> finger covers lens (hidden cut)
seg s3a 9.20 1.00 1 1.00  # speed-ramped pickup + tilt up, face lands on beat 7
seg s3b 10.20 1.00 1 1.00   # hold on face
seg s4 11.70 1.53 1 1.53    # cut on the drop: phone set down, she steps back
seg s5 21.98 2.97 1 2.97    # hard cut to wide on beat 12, twirl peaks on beat 16
seg s6 41.30 1.53 1 1.53    # jump cut on beat 18: walk-in to lens, loops
printf "file '%s.mp4'\n" s1 s2 s3a s3b s4 s5 s6 > list.txt
ffmpeg -v error -y -f concat -safe 0 -i list.txt -c copy video_silent.mp4
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 video_silent.mp4)
# 117.5 BPM guide beat: kick on every beat (first at 0.07s), hat on off-beats. Royalty-free, synthesized.
B=0.5106
ffmpeg -v error -y -f lavfi -i "aevalsrc='0.9*sin(2*PI*(50+90*exp(-mod(t-0.07,$B)*30))*mod(t-0.07,$B))*exp(-mod(t-0.07,$B)*9)*gte(t,0.07)+0.12*(random(0)*2-1)*exp(-mod(t-0.07-$B/2,$B)*60)*gte(t,0.07+$B/2):s=48000:c=stereo:d=$D'" -af "afade=t=out:st=$(echo "$D-0.3"|bc):d=0.3,alimiter=limit=0.8" guide.wav
ffmpeg -v error -y -i video_silent.mp4 -i guide.wav -c:v copy -c:a aac -b:a 192k -shortest draft_with_guide_beat.mp4
ffmpeg -v error -y -i video_silent.mp4 -f lavfi -i anullsrc=r=48000:cl=stereo -c:v copy -c:a aac -shortest draft_for_instagram_no_music.mp4
ls -la *.mp4; echo "duration $D"
