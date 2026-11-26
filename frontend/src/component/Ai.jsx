import React, { useContext, useState, useRef, useEffect } from 'react';
import ai from "../assets/ai.png";
import { shopDataContext } from '../context/ShopContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import open from "../assets/open.mp3";

function Ai() {
  const { showSearch, setShowSearch } = useContext(shopDataContext);
  const navigate = useNavigate();
  const [activeAi, setActiveAi] = useState(false);

  const openingSoundRef = useRef(null);
  const recognitionRef = useRef(null);
  const showSearchRef = useRef(showSearch);
  showSearchRef.current = showSearch; // keep latest value inside event handlers

  // speak helper
  function speak(message) {
    const utterance = new SpeechSynthesisUtterance(message);
    window.speechSynthesis.speak(utterance);
  }

  useEffect(() => {
    // prepare sound once
    openingSoundRef.current = new Audio(open);

    // browser constructor (NOTE: capital S)
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.log("SpeechRecognition not supported in this browser");
      return;
    }

    // create recognition instance once
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US"; // change to "hi-IN" if you want Hindi
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript.trim();
      const t = transcript.toLowerCase();
      console.log("Transcript:", t);

      if (t.includes("search") && t.includes("open") && !showSearchRef.current) {
        speak("opening search");
        setShowSearch(true);
        navigate("/collection");
      } else if (t.includes("search") && t.includes("close") && showSearchRef.current) {
        speak("closing search");
        setShowSearch(false);
      } else if (t.includes("collection") || t.includes("collections") || t.includes("product") || t.includes("products")) {
        speak("opening collection page");
        navigate("/collection");
      } else if (t.includes("about")) {
        speak("opening about page");
        navigate("/about");
        setShowSearch(false);
      } else if (t.includes("home")) {
        speak("opening home page");
        navigate("/");
        setShowSearch(false);
      } else if (t.includes("cart") || t.includes("kaat") || t.includes("caat")) {
        speak("opening your cart");
        navigate("/cart");
        setShowSearch(false);
      } else if (t.includes("contact")) {
        speak("opening contact page");
        navigate("/contact");
        setShowSearch(false);
      } else if (t.includes("order") || t.includes("orders") || t.includes("myorders")) {
        speak("opening your orders page");
        navigate("/order");
        setShowSearch(false);
      } else {
        toast.error("Try Again");
      }
    };

    recognition.onend = () => {
      setActiveAi(false);
    };

    recognition.onerror = (err) => {
      console.error("Speech recognition error:", err);
      setActiveAi(false);
      toast.error("Voice recognition error");
    };

    recognitionRef.current = recognition;

    // cleanup on unmount
    return () => {
      if (recognitionRef.current) {
        try { recognitionRef.current.abort(); } catch (e) { /* ignore */ }
        recognitionRef.current = null;
      }
    };
  }, [navigate, setShowSearch]); // dependencies

  const handleClick = () => {
    const rec = recognitionRef.current;
    if (!rec) {
      toast.error("Speech recognition not supported in this browser");
      return;
    }
    try {
      rec.start();
      openingSoundRef.current?.play();
      setActiveAi(true);
    } catch (err) {
      console.error("Could not start recognition:", err);
      toast.error("Could not start voice recognition");
    }
  };

  return (
    <div className='fixed lg:bottom-[20px] md:bottom-[40px] bottom-[80px] left-[2%]' onClick={handleClick}>
      <img
        src={ai}
        alt="ai"
        className={`w-[100px] cursor-pointer ${activeAi ? 'translate-x-[10%] translate-y-[-10%] scale-125 ' : 'translate-x-[0] translate-y-[0] scale-100'} transition-transform`}
        style={{ filter: `${activeAi ? "drop-shadow(0px 0px 30px #00d2fc)" : "drop-shadow(0px 0px 20px black)"}` }}
      />
    </div>
  );
}

export default Ai;
//Ranjan kumar