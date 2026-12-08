#!/bin/bash
set -e
A=${WORK:-.}/assets
cd ${WORK:-.}/build15
TM="zscale=tin=arib-std-b67:min=bt2020nc:pin=bt2020:t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p"
LOOK="scale=1080:1920:flags=lanczos,eq=brightness=0.03:contrast=1.04:saturation=1.12,colorbalance=rm=0.02:bm=-0.02"
# seg name clip src_start out_dur
seg(){ ffmpeg -v error -y -ss $3 -t $4 -i "$A/IMG_$2.MOV" -an -vf "$TM,$LOOK,setpts=PTS-STARTPTS,fps=30" -t $4 -c:v libx264 -crf 16 -preset medium $1.mp4; }
seg c01 6465 0.90  0.58   # empty floor POV (beat 1)
seg c02 6462 7.75  1.02   # boot steps in, plants on beat 3
seg c03 6460 13.60 0.51   # zipper boot close-up (beat 4)
seg c04 6469 7.51  0.51   # squat, finger covers lens (beat 5)
seg c05 6469 9.20  1.02   # pickup + tilt up, face lands on beat 8
seg c06 6460 18.60 0.51   # face, second take (beat 8)
seg c07 6454 20.20 1.53   # THE DROP (beat 9): steps back, hands into hair
seg c08 6468 20.00 1.02   # wide walk towards camera (beat 12)
seg c09 6460 30.75 1.02   # closer walk, hand in hair (beat 14)
seg c10 6463 24.06 2.04   # walk + spin, back to camera on beat 19
seg c11 6454 34.30 1.53   # walk in, hand on head (beat 20)
seg c12 6454 35.90 1.53   # over-the-shoulder look back (beat 23)
seg c13 6469 40.67 2.16   # walk into the lens, loop point (beat 26 -> end)
ls c*.mp4 | sed "s/.*/file '&'/" > list.txt
ffmpeg -v error -y -f concat -safe 0 -i list.txt -c copy video_silent.mp4
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 video_silent.mp4)
B=0.5106
ffmpeg -v error -y -f lavfi -i "aevalsrc='0.9*sin(2*PI*(50+90*exp(-mod(t-0.07,$B)*30))*mod(t-0.07,$B))*exp(-mod(t-0.07,$B)*9)*gte(t,0.07)+0.12*(random(0)*2-1)*exp(-mod(t-0.07-$B/2,$B)*60)*gte(t,0.07+$B/2):s=48000:c=stereo:d=$D'" -af "afade=t=out:st=$(echo "$D-0.3"|bc):d=0.3,alimiter=limit=0.8" guide.wav
ffmpeg -v error -y -i video_silent.mp4 -i guide.wav -c:v copy -c:a aac -b:a 192k -shortest reel15_with_guide_beat.mp4
ffmpeg -v error -y -i video_silent.mp4 -f lavfi -i anullsrc=r=48000:cl=stereo -c:v copy -c:a aac -shortest reel15_no_music.mp4
echo "duration $D"
