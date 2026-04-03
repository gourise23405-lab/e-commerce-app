import React, { useState } from "react";

function Home({ addToCart }) {
  const [search, setSearch] = useState("");

  // 🛍️ Products
  const products = [
    {
      id: 1,
      name: "Shoes",
      price: 999,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    },
    {
      id: 2,
      name: "Watch",
      price: 1999,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    },
    {
      id: 3,
      name: "Phone",
      price: 15000,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    },
  ];

  // 🔊 Voice Reply (Stable)
  const speak = (text) => {
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";

    setTimeout(() => {
      window.speechSynthesis.speak(speech);
    }, 200);
  };

  // 🎤 Voice Search + Commands
  const startVoiceSearch = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice search not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN"; // 👈 English support
    recognition.start();

    recognition.onresult = (event) => {
      let voiceText = event.results[0][0].transcript
        .toLowerCase()
        .trim();

      console.log("Voice:", voiceText);

      // 🛒 ADD TO CART (ENGLISH)
      if (voiceText.includes("add")) {
        if (voiceText.includes("shoes")) {
          const item = products.find((p) => p.name === "Shoes");
          addToCart(item);
          speak("Added shoes to cart");
          return;
        }

        if (voiceText.includes("watch")) {
          const item = products.find((p) => p.name === "Watch");
          addToCart(item);
          speak("Added watch to cart");
          return;
        }

        if (voiceText.includes("phone")) {
          const item = products.find((p) => p.name === "Phone");
          addToCart(item);
          speak("Added phone to cart");
          return;
        }
      }

      // 🛒 ADD TO CART (KANNADA)
      if (
        voiceText.includes("ಚಪ್ಪಲ್") ||
        voiceText.includes("ಚಪ್ಪಲ")
      ) {
        const item = products.find((p) => p.name === "Shoes");
        addToCart(item);
        speak("Added shoes to cart");
        return;
      }

      if (
        voiceText.includes("ಗಡಿಯಾರ") ||
        voiceText.includes("ಮಾಚ್")
      ) {
        const item = products.find((p) => p.name === "Watch");
        addToCart(item);
        speak("Added watch to cart");
        return;
      }

      if (voiceText.includes("ಮೊಬೈಲ್")) {
        const item = products.find((p) => p.name === "Phone");
        addToCart(item);
        speak("Added phone to cart");
        return;
      }

      // 🔍 SEARCH (ENGLISH)
      if (voiceText.includes("shoes")) {
        setSearch("shoes");
        speak("Showing shoes");
      } else if (voiceText.includes("watch")) {
        setSearch("watch");
        speak("Showing watch");
      } else if (voiceText.includes("phone")) {
        setSearch("phone");
        speak("Showing phone");
      }

      // 🔍 SEARCH (KANNADA)
      else if (voiceText.includes("ಚಪ್ಪಲ್")) {
        setSearch("shoes");
        speak("Showing shoes");
      } else if (voiceText.includes("ಗಡಿಯಾರ")) {
        setSearch("watch");
        speak("Showing watch");
      } else if (voiceText.includes("ಮೊಬೈಲ್")) {
        setSearch("phone");
        speak("Showing phone");
      } else {
        setSearch(voiceText);
        speak("Searching " + voiceText);
      }
    };
  };

  // 🔍 Filter
  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>🛍️ Products</h2>

      {/* 🔍 Search + 🎤 */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={startVoiceSearch}>🎤</button>
      </div>

      {/* 📦 Products */}
      <div className="products">
        {filteredProducts.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>

            <button onClick={() => addToCart(item)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;