import React from "react";
import "./McqText.css";
import { useParams } from "react-router-dom";

const data = [
  { id: "67f24c99bb7caa147466d5f2", imgs: "https://forms.gle/JBABzjrJrbzAaaAr7" },
  { id: "67cf0580eb2839665f65d12d", imgs: "https://forms.gle/cV7dXTEcare6DhFG9" },
  { id: "67a3a260437648ad80a64135", imgs: "https://forms.gle/DHAVYtmThz2YLnzD7" },
  { id: "674c415d3622dad39112344e", imgs: "https://forms.gle/FTqFHLfZ7ehqqJSP8" },
  { id: "2534343", imgs: "https://docs.google.com/forms/d/e/1FAIpQLSchG0sb1OUSZID4_Sy1CoirV7adb5wCdJyViHv5Cfy_oeOb-Q/viewform?usp=sf_link" },
  { id: "6727e92a3622dad3911228ef", imgs: "https://docs.google.com/forms/d/e/1FAIpQLSeqlIc7W4MoIjxZDQ23cDGAdgReWp-OSCwZeaSFJ-udtjG7Hw/viewform" },
  { id: "647c36a10fc40b8b395f52c3", imgs: "https://docs.google.com/forms/d/e/1FAIpQLSdf_b589phY5cn5fRYmZg912AlnawKqpZ0FUaIjSsVfTMAu4w/viewform?usp=sf_link" },
  { id: "64782d1bc35ee4776eb6da91", imgs: "https://docs.google.com/forms/d/e/1FAIpQLSchG0sb1OUSZID4_Sy1CoirV7adb5wCdJyViHv5Cfy_oeOb-Q/viewform?usp=sf_link" },
  { id: "640452e8f10cf9b05a8c3111", imgs: "https://docs.google.com/forms/d/e/1FAIpQLScKyB94u8YZohcbzvZecQLvaqAEL-9U78-vUsa_2Xl9CUAYdg/viewform?usp=sf_link" },
  { id: "63d54ad724d8317e4ff6a239", imgs: "https://docs.google.com/forms/d/e/1FAIpQLSe3cDZiJpqq1alWjUVptF6v65TKgkMbEktzngvYcYt1BUbkWw/viewform?usp=sf_link" },
  { id: "6330166929a31f5f8d320582", imgs: "https://docs.google.com/forms/d/e/1FAIpQLSem0D1mU0E9UC1E4NVi0bdO2sZkKmFrfGWr6IF8jYSkUyXf1Q/viewform?usp=sf_link" },
  { id: "62e01c4641f25014845c7447", imgs: "https://docs.google.com/forms/d/e/1FAIpQLSf4uqEs7_rDt-bYFT75uz03G6HFyRTag3QY4ag8v2Nvsn3l6w/viewform?usp=sf_link" },
  { id: "62b5e2dd6a7747a3b83c9d93", imgs: "https://docs.google.com/forms/d/e/1FAIpQLSdqWkJ1U8o-bL0-NkWaJWEWKiowZY5lmCLoh1PtvCBZjBS_fg/viewform?usp=sf_link" },
  { id: "62b5b6e46a7747a3b83c9d92", imgs: "https://docs.google.com/forms/d/e/1FAIpQLSf43IQuiPsAIIGnvsUohB3qH5sF2dFQDN8epARYouR8ucmJ1A/viewform?usp=sf_link" }
];

const McqFormEmbed = () => {
  const { id } = useParams();
  const find_id = data.find(item => item.id === id);

  if (!find_id) return <h1>Not Found</h1>;

  return (
    <div className="container my-5">
      <div className="text-center mb-4 testList">
        <img
          src="https://www.appliedforensicresearchsciences.in/static/media/mcqTest.2059b2917b2ae3945d79.png"
          alt="MCQ TEST TOPICs"
          className="img-fluid"
        />
      </div>
      
      <div className="iframe-container">
        <iframe
          src={find_id.imgs}
          title="MCQ Google Form"
          loading="lazy"
        >
          Loading...
        </iframe>
      </div>
    </div>
  );
};

export default McqFormEmbed;
