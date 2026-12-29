// Run the gate on the audio thread so background tab throttling cannot leave it open.
class VoiceGate extends AudioWorkletProcessor {
 constructor(){
   super();this.level=-55;this.hold=0;this.gain=0;
   this.port.onmessage=e=>{this.level=e.data}
 }
 process(inputs,outputs){
   const samples=inputs[0]?.[0],out=outputs[0][0];
   if(!samples)return true;
   let power=0;
   for(const x of samples)power+=x*x;
   if(this.level<=-80||power/samples.length>=10**(this.level/10))this.hold=sampleRate*.24;
   const open=this.hold>0;this.hold-=samples.length;
   for(let i=0;i<samples.length;i++){
     this.gain=open?Math.min(1,this.gain+1/(sampleRate*.003)):Math.max(0,this.gain-1/(sampleRate*.015));
     out[i]=samples[i]*this.gain
   }
   return true
 }
}
registerProcessor('vi-gate',VoiceGate);
// The sound taken by the Windows application (screen sharing, music listened to together): 16 bits, two channels, a few times a
// second. A small reserve hides the uneven arrival; when it grows too long, it is cut, so the sound never falls behind the picture.
class PcmPlayer extends AudioWorkletProcessor {
 constructor(){
   super();this.ring=new Float32Array(48000);this.read=this.write=this.held=0;this.ready=false;
   this.port.onmessage=e=>{
     const got=e.data;
     for(let i=0;i<got.length;i++){this.ring[this.write]=got[i]/32768;this.write=(this.write+1)%this.ring.length}
     this.held+=got.length;
     if(this.held>28800){this.held=9600;this.read=(this.write-this.held+this.ring.length)%this.ring.length}
     if(this.held>=7680)this.ready=true
   }
 }
 process(inputs,outputs){
   const [left,right]=outputs[0];
   if(!this.ready||this.held<left.length*2){this.ready=false;return true}
   for(let i=0;i<left.length;i++){left[i]=this.ring[this.read];(right||left)[i]=this.ring[this.read+1];this.read=(this.read+2)%this.ring.length}
   this.held-=left.length*2;return true
 }
}
registerProcessor('vl-pcm',PcmPlayer);
