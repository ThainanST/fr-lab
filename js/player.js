(function(){
    const synth = window.speechSynthesis;
    let voices = [];
    let currentIndex = 0;

    function $(id){ return document.getElementById(id); }

    function updateRateDisplay() {
        const rateInput = $('rate');
        const rateVal = $('rate-val');
        if(rateInput && rateVal) rateVal.innerText = rateInput.value + 'x';
    }

    function loadVoices() {
        voices = synth.getVoices().filter(v => v.lang && v.lang.startsWith('fr'));
        const s1 = $('voice1');
        const s2 = $('voice2');
        if(!s1 || !s2) return;
        s1.innerHTML = '';
        s2.innerHTML = '';
        voices.forEach((voice, i) => {
            const opt1 = document.createElement('option');
            opt1.value = i; opt1.textContent = voice.name;
            const opt2 = opt1.cloneNode(true);
            s1.appendChild(opt1);
            s2.appendChild(opt2);
        });
        if(voices.length > 1) {
            const maleIdx = voices.findIndex(v => v.name.toLowerCase().includes('henri') || v.name.toLowerCase().includes('paul') || v.name.toLowerCase().includes('male'));
            const femaleIdx = voices.findIndex(v => v.name.toLowerCase().includes('denise') || v.name.toLowerCase().includes('sophie') || v.name.toLowerCase().includes('female'));
            s1.selectedIndex = maleIdx !== -1 ? maleIdx : 0;
            s2.selectedIndex = femaleIdx !== -1 ? femaleIdx : (voices.length > 1 ? 1 : 0);
        }
    }

    if (speechSynthesis && typeof speechSynthesis.onvoiceschanged !== 'undefined') {
        speechSynthesis.onvoiceschanged = loadVoices;
    }

    function safeGetRate(){
        const r = $('rate');
        return r ? parseFloat(r.value) || 1.0 : 1.0;
    }

    function highlightRow(idx) {
        document.querySelectorAll('.dialogue-line, .translation-line').forEach(el => el.classList.remove('active-row'));
        if(idx >= 0) {
            const fr = document.getElementById('fr-' + idx);
            const pt = document.getElementById('pt-' + idx);
            if(fr) fr.classList.add('active-row');
            if(pt) pt.classList.add('active-row');
        }
    }

    function getSpeakText(el){
        if(!el) return '';
        const sp = el.querySelector('.speaker-name');
        if(sp) {
            // remove speaker name text from content
            return el.textContent.replace(sp.textContent, '').trim().replace(/^:\s*/, '');
        }
        return el.textContent.trim();
    }

    window.pauseAudio = function(){ if(synth) synth.pause(); };
    window.resumeAudio = function(){ if(synth) synth.resume(); };
    window.stopAudio = function(){ if(synth) synth.cancel(); highlightRow(-1); };

    window.lireDialogue = function(){
        if(!synth) return;
        synth.cancel();
        currentIndex = 0;
        updateRateDisplay();
        speak();
    };

    function speak(){
        const lines = document.querySelectorAll('.dialogue-line');
        if(!lines || lines.length === 0) { highlightRow(-1); return; }
        if (currentIndex < lines.length) {
            highlightRow(currentIndex);
            const el = lines[currentIndex];
            const text = getSpeakText(el);
            const role = el.getAttribute('data-role') || '1';
            const sel = document.getElementById('voice' + role);
            const voiceIdx = sel ? parseInt(sel.value, 10) : NaN;

            const utterance = new SpeechSynthesisUtterance(text);
            const rate = safeGetRate();
            utterance.rate = rate;
            utterance.lang = 'fr-FR';
            if(!isNaN(voiceIdx) && voices[voiceIdx]) utterance.voice = voices[voiceIdx];

            utterance.onend = () => {
                currentIndex++;
                setTimeout(speak, 700);
            };
            synth.speak(utterance);
        } else {
            highlightRow(-1);
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        updateRateDisplay();
        const rate = $('rate'); if(rate) rate.addEventListener('input', updateRateDisplay);
        // load voices now (may be empty until onvoiceschanged)
        if(speechSynthesis) loadVoices();
    });
})();
