export const audioKey=text=>String(text).trim().toLowerCase().replace(/\s+/g,' ');
export function englishVoice(voices){
 return voices.filter(v=>/^en(?:[-_]|$)/i.test(v.lang)).sort((a,b)=>score(b)-score(a))[0]||null;
}
function score(v){return (/^en[-_]US$/i.test(v.lang)?100:0)+(/premium|enhanced|natural|neural/i.test(v.name)?50:0)+(/samantha|ava|jenny|aria|google us english/i.test(v.name)?20:0)+(v.localService?5:0)}
// Recorded audio is the primary voice on every device. Web Speech is a fallback.
export function createPronunciationPlayer({clips,base,rate=()=>1,onError=()=>{},AudioClass=globalThis.Audio,synth=globalThis.speechSynthesis,Utterance=globalThis.SpeechSynthesisUtterance,gap=280}){
 const files=new Map(clips.map(c=>[audioKey(c.text),c.file]));let generation=0,media=null,utterance=null,timer=null;
 function stop(){generation++;clearTimeout(timer);if(media){media.onended=null;media.onerror=null;media.pause();media.removeAttribute('src');media.load();media=null}if(synth)synth.cancel();utterance=null}
 function speak(texts){stop();const token=generation;const list=(Array.isArray(texts)?texts:String(texts).split(',')).filter(t=>String(t).trim());let n=0;
  const speed=()=>Math.min(1.25,Math.max(.75,Number(rate())||1));
  function next(){if(token!==generation||n>=list.length)return;const text=String(list[n++]).trim(),file=files.get(audioKey(text));
   const ended=()=>{if(token===generation)timer=setTimeout(next,gap)};
   function fallback(){if(token!==generation)return;if(!synth||!Utterance){onError();return}utterance=new Utterance(text);utterance.lang='en-US';utterance.voice=englishVoice(synth.getVoices());utterance.rate=speed()*.9;utterance.pitch=1;utterance.volume=1;utterance.onend=ended;utterance.onerror=e=>{if(token===generation&&e.error!=='canceled'&&e.error!=='interrupted')onError()};synth.speak(utterance)}
   if(!file||!AudioClass){fallback();return}
   const audio=media=new AudioClass(base+'audio/'+file);audio.preload='auto';audio.volume=1;audio.playbackRate=speed();audio.preservesPitch=true;audio.webkitPreservesPitch=true;let failed=false;
   const fail=()=>{if(failed||token!==generation)return;failed=true;audio.onended=null;audio.onerror=null;audio.pause();fallback()};audio.onended=ended;audio.onerror=fail;
   try{const playing=audio.play();if(playing?.catch)playing.catch(fail)}catch{fail()}
  }next();
 }
 return {speak,stop};
}
