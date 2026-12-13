import React from "react";
import style from "./Completed.module.css";
function Completed() {
  const cardImages = [
    {
      img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1741458199/m8zfvj20uy5ie2lk4jw6.jpg",
      title: "𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐀𝐮𝐝𝐢𝐨 𝐀𝐧𝐝 𝐕𝐢𝐝𝐞𝐨 𝐀𝐮𝐭𝐡𝐞𝐧𝐭𝐢𝐜𝐚𝐭𝐢𝐨𝐧",
      name: "🎓🕵️🔎Join us for the upcoming 5 Days Capsule Training Program on 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐀𝐮𝐝𝐢𝐨 𝐀𝐧𝐝 𝐕𝐢𝐝𝐞𝐨 𝐀𝐮𝐭𝐡𝐞𝐧𝐭𝐢𝐜𝐚𝐭𝐢𝐨𝐧 🔊🎥🎦organized by 𝐀𝐩𝐩𝐥𝐢𝐞𝐝 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐑𝐞𝐬𝐞𝐚𝐫𝐜𝐡 𝐒𝐜𝐢𝐞𝐧𝐜𝐞𝐬, 𝐈𝐧𝐝𝐢𝐚 collaboration with Division of Forensic Science, 𝐒𝐫𝐢 𝐑𝐚𝐦𝐚𝐜𝐡𝐚𝐧𝐝𝐫𝐚 𝐈𝐧𝐬𝐭𝐢𝐭𝐮𝐭𝐞 𝐨𝐟 𝐇𝐢𝐠𝐡𝐞𝐫 𝐄𝐝𝐮𝐜𝐚𝐭𝐢𝐨𝐧 𝐚𝐧𝐝 𝐑𝐞𝐬𝐞𝐚𝐫𝐜𝐡 (Category-I, Deemed to be University) Porur, Chennai, Tamil Nadu.",
    },
    {
      img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1741458127/jelghvzr9ck5kvyp6ssm.jpg",
      title: "𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐒𝐜𝐢𝐞𝐧𝐜𝐞 𝐌𝐂𝐐 𝐓𝐞𝐬𝐭 𝐒𝐞𝐫𝐢𝐞",
      name: "Greetings from 𝗔𝗽𝗽𝗹𝗶𝗲𝗱 𝗙𝗼𝗿𝗲𝗻𝘀𝗶𝗰 𝗥𝗲𝘀𝗲𝗮𝗿𝗰𝗵 𝗦𝗰𝗶𝗲𝗻𝗰𝗲𝘀 🇮🇳. 🅰🅵🆁🆂 brings you this amazing opportunity to join the upcoming 𝐌𝐨𝐜𝐤 𝐓𝐞𝐬𝐭 𝐒𝐞𝐫𝐢𝐞𝐬. 🔗 Registration is now open! Secure your spot and gain access to this exceptional learning opportunity by visiting the following link:",
    },
    {
      img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1739602276/hri35e68z2idlv2oujm6.png",
      title: "𝗙𝗼𝗿𝗲𝗻𝘀𝗶𝗰 𝗖𝗵𝗲𝗺𝗶𝘀𝘁𝗿𝘆 𝗮𝗻𝗱 𝗧𝗼𝘅𝗶𝗰𝗼𝗹𝗼𝗴𝘆 🧪🧪💊",
      name: "𝘛𝘩𝘪𝘴 𝘱𝘳𝘰𝘨𝘳𝘢𝘮 𝘪𝘴 𝘥𝘦𝘴𝘪𝘨𝘯𝘦𝘥 𝘧𝘰𝘳 F𝘰𝘳𝘦𝘯𝘴𝘪𝘤 𝘱𝘳𝘰𝘧𝘦𝘴𝘴𝘪𝘰𝘯𝘢𝘭𝘴, 𝘳𝘦𝘴𝘦𝘢𝘳𝘤𝘩𝘦𝘳𝘴, 𝘢𝘯𝘥 𝘴𝘵𝘶𝘥𝘦𝘯𝘵𝘴 𝘴𝘦𝘦𝘬𝘪𝘯𝘨 𝘵𝘰 𝘦𝘯𝘩𝘢𝘯𝘤𝘦 𝘵𝘩𝘦𝘪𝘳 𝘬𝘯𝘰𝘸𝘭𝘦𝘥𝘨𝘦 𝘢𝘯𝘥 𝘴𝘬𝘪𝘭𝘭𝘴 𝘪𝘯 𝗙𝗼𝗿𝗲𝗻𝘀𝗶𝗰 𝗖𝗵𝗲𝗺𝗶𝘀𝘁𝗿𝘆 𝗮𝗻𝗱 𝗧𝗼𝘅𝗶𝗰𝗼𝗹𝗼𝗴𝘆. Program Highlights: - Expert instructors with extensive experience - Interactive sessions and case studies - Exclusive online resources and materials - Certificate of completion - Networking opportunities",
    },
    {
      img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1740231505/qorues3efdyfrcwnldg4.jpg",
      title:
        "𝐌𝐨𝐛𝐢𝐥𝐞 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜𝐬-𝐀𝐧 𝐀𝐝𝐯𝐚𝐧𝐜𝐞𝐝 𝐆𝐮𝐢𝐝𝐞 𝐭𝐨 𝐃𝐢𝐠𝐢𝐭𝐚𝐥 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜𝐬 𝐈𝐧𝐯𝐞𝐬𝐭𝐢𝐠𝐚𝐭𝐢𝐨𝐧",
      name: "🎓🕵️🔎Join us for the upcoming 1 Day National Workshop on 𝐌𝐨𝐛𝐢𝐥𝐞 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜𝐬-𝐀𝐧 𝐀𝐝𝐯𝐚𝐧𝐜𝐞𝐝 𝐆𝐮𝐢𝐝𝐞 𝐭𝐨 𝐃𝐢𝐠𝐢𝐭𝐚𝐥 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜𝐬 𝐈𝐧𝐯𝐞𝐬𝐭𝐢𝐠𝐚𝐭𝐢𝐨𝐧 📳📳 organized by 𝐀𝐩𝐩𝐥𝐢𝐞𝐝 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐑𝐞𝐬𝐞𝐚𝐫𝐜𝐡 𝐒𝐜𝐢𝐞𝐧𝐜𝐞𝐬, 𝐈𝐧𝐝𝐢𝐚 🇮🇳 Program Highlights: - Expert instructors with extensive experience - Interactive sessions and case studies - Exclusive online resources and materials - Certificate of completion - Networking opportunities",
    },
    {
      img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1740232406/ktzbrnvohtverw5z3mu8.jpg",
      title: "Forensice Science",
      name: "Training Program",
    },
    {
      img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1740232263/qioejcfd5kbnmoy80ovw.jpg",
      title: "Forensic Chemistry Test",
      name: "Forensic Chemistry Test",
    },
    {
      img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1740231763/z1ks7zzazsj02cp2f2lb.jpg",
      title: "𝑭𝒐𝒓𝒆𝒏𝒔𝒊𝒄 𝑨𝒏𝒕𝒉𝒓𝒐𝒑𝒐𝒍𝒐𝒈𝒚 𝒂𝒏𝒅 𝑬𝒏𝒕𝒐𝒎𝒐𝒍𝒐𝒈𝒚",
      name: "𝐀𝐩𝐩𝐥𝐢𝐞𝐝 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐑𝐞𝐬𝐞𝐚𝐫𝐜𝐡 𝐒𝐜𝐢𝐞𝐧𝐜𝐞𝐬 🇮🇳 𝘪𝘯𝘷𝘪𝘵𝘦𝘴 𝘺𝘰𝘶 𝘵𝘰 𝘢 𝘤𝘰𝘮𝘱𝘳𝘦𝘩𝘦𝘯𝘴𝘪𝘷𝘦 𝘰𝘯𝘦-𝘮𝘰𝘯𝘵𝘩 𝘖𝘯𝘭𝘪𝘯𝘦 𝘐𝘯𝘵𝘦𝘳𝘯𝘢𝘵𝘪𝘰𝘯𝘢𝘭 𝘛𝘳𝘢𝘪𝘯𝘪𝘯𝘨 𝘗𝘳𝘰𝘨𝘳𝘢𝘮. 𝘛𝘩𝘪𝘴 𝘱𝘳𝘰𝘨𝘳𝘢𝘮 𝘪𝘴 𝘥𝘦𝘴𝘪𝘨𝘯𝘦𝘥 𝘧𝘰𝘳 F𝘰𝘳𝘦𝘯𝘴𝘪𝘤 𝘱𝘳𝘰𝘧𝘦𝘴𝘴𝘪𝘰𝘯𝘢𝘭𝘴, 𝘳𝘦𝘴𝘦𝘢𝘳𝘤𝘩𝘦𝘳𝘴, 𝘢𝘯𝘥 𝘴𝘵𝘶𝘥𝘦𝘯𝘵𝘴 𝘴𝘦𝘦𝘬𝘪𝘯𝘨 𝘵𝘰 𝘦𝘯𝘩𝘢𝘯𝘤𝘦 𝘵𝘩𝘦𝘪𝘳 𝘬𝘯𝘰𝘸𝘭𝘦𝘥𝘨𝘦 𝘢𝘯𝘥 𝘴𝘬𝘪𝘭𝘭𝘴 𝘪𝘯 𝘍𝘰𝘳𝘦𝘯𝘴𝘪𝘤 𝘈𝘯𝘵𝘩𝘳𝘰𝘱𝘰𝘭𝘰𝘨𝘺 𝘢𝘯𝘥 𝘌𝘯𝘵𝘰𝘮𝘰𝘭𝘰𝘨𝘺. Program Highlights: - Expert instructors with extensive experience - Interactive sessions and case studies - Exclusive online resources and materials - Certificate of completion - Networking opportunities Program Coverage: 𝙁𝙤𝙧𝙚𝙣𝙨𝙞𝙘 𝘼𝙣𝙩𝙝𝙧𝙤𝙥𝙤𝙡𝙤𝙜𝙮🦴 - 𝑯𝒖𝒎𝒂𝒏 𝑶𝒔𝒕𝒆𝒐𝒍𝒐𝒈𝒚 𝒂𝒏𝒅 𝑺𝒌𝒆𝒍𝒆𝒕𝒂𝒍 𝑨𝒏𝒂𝒍𝒚𝒔𝒊𝒔 - 𝑨𝒈𝒆, 𝑺𝒆𝒙 𝒂𝒏𝒅 𝑨𝒏𝒄𝒆𝒔𝒕𝒓𝒚 𝑬𝒔𝒕𝒊𝒎𝒂𝒕𝒊𝒐𝒏 - 𝑻𝒓𝒂𝒖𝒎𝒂 𝒂𝒏𝒅 𝑰𝒏𝒋𝒖𝒓𝒚 𝑨𝒏𝒂𝒍𝒚𝒔𝒊𝒔 etc... 𝙁𝙤𝙧𝙚𝙣𝙨𝙞𝙘 𝙀𝙣𝙩𝙤𝙢𝙤𝙡𝙤𝙜𝙮🦋 - 𝑰𝒏𝒔𝒆𝒄𝒕 𝑩𝒊𝒐𝒍𝒐𝒈𝒚 𝒂𝒏𝒅 𝑬𝒄𝒐𝒍𝒐𝒈𝒚 - 𝑰𝒏𝒔𝒆𝒄𝒕 𝑺𝒖𝒄𝒄𝒆𝒔𝒔𝒊𝒐𝒏 𝒂𝒏𝒅 𝑫𝒆𝒑𝒐𝒔𝒊𝒕𝒊𝒐𝒏 - 𝑭𝒐𝒓𝒆𝒏𝒔𝒊𝒄 𝑬𝒏𝒕𝒐𝒎𝒐𝒍𝒐𝒈𝒚 𝒊𝒏 𝑫𝒆𝒂𝒕𝒉 𝑰𝒏𝒗𝒆𝒔𝒕𝒊𝒈𝒂𝒕𝒊𝒐𝒏 - 𝑰𝒏𝒔𝒆𝒄𝒕 𝑬𝒗𝒊𝒅𝒆𝒏𝒄𝒆 𝑪𝒐𝒍𝒍𝒆𝒄𝒕𝒊𝒐𝒏 𝒂𝒏𝒅 𝑨𝒏𝒂𝒍𝒚𝒔𝒊𝒔 etc..",
    },
    {
      img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1737916322/igo8e78g2etynuak7xex.jpg",
      title: "Limited Time Internship Opportunity",
      name: "🎓🕵️🔎Join us for the upcoming 𝐎𝐧𝐞 𝐌𝐨𝐧𝐭𝐡 𝐋𝐚𝐛 𝐁𝐚𝐬𝐞𝐝 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐒𝐜𝐢𝐞𝐧𝐜𝐞 𝐈𝐧𝐭𝐞𝐫𝐧𝐬𝐡𝐢𝐩 𝐏𝐫𝐨𝐠𝐫𝐚𝐦𝐦𝐞 Organized by 𝑨𝑷𝑷𝑳𝑰𝑬𝑫 𝑭𝑶𝑹𝑬𝑵𝑺𝑰𝑪 𝑺𝑪𝑰𝑬𝑵𝑪𝑬 𝑳𝑨𝑩𝑶𝑹𝑨𝑻𝑶𝑹𝒀. Don't miss the opportunity 🚨 Secure your seat now, 𝐊𝐞𝐲 𝐁𝐞𝐧𝐞𝐟𝐢𝐭𝐬 🕵🏼‍♀️ 𝑴𝒐𝒓𝒕𝒖𝒂𝒓𝒚 𝑽𝒊𝒔𝒊𝒕 + 𝑯𝒂𝒓𝒅𝒄𝒐𝒑𝒚 𝒐𝒇 𝒕𝒉𝒆 𝑰𝒏𝒕𝒆𝒓𝒏𝒔𝒉𝒊𝒑 𝑪𝒆𝒓𝒕𝒊𝒇𝒊𝒄𝒂𝒕𝒆 + 𝑯𝒂𝒓𝒅𝒄𝒐𝒑𝒚 𝒐𝒇 𝒕𝒉𝒆 𝑴𝒐𝒓𝒕𝒖𝒂𝒓𝒚 𝑽𝒊𝒔𝒊𝒕 𝑪𝒆𝒓𝒕𝒊𝒇𝒊𝒄𝒂𝒕𝒆 (𝑷𝒐𝒔𝒕 𝑴𝒐𝒓𝒕𝒆𝒎 𝑷𝒓𝒐𝒄𝒆𝒆𝒅𝒊𝒏𝒈𝒔)",
    },
    {
      img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1735582647/rcq8aqs4rgje8x3xklvy.jpg",
      title: "𝑭𝒐𝒓𝒆𝒏𝒔𝒊𝒄 𝑺𝒄𝒊𝒆𝒏𝒄𝒆 & 𝑪𝒓𝒊𝒎𝒊𝒏𝒐𝒍𝒐𝒈𝒚",
      name: "𝐘𝐨𝐮 𝐰𝐢𝐥𝐥 𝐡𝐚𝐯𝐞 𝐭𝐡𝐞 𝐜𝐡𝐚𝐧𝐜𝐞 𝐭𝐨 𝐜𝐨𝐥𝐥𝐚𝐛𝐨𝐫𝐚𝐭𝐞 𝐝𝐢𝐫𝐞𝐜𝐭𝐥𝐲 𝐰𝐢𝐭𝐡 𝐨𝐮𝐫 𝐞𝐱𝐩𝐞𝐫𝐢𝐞𝐧𝐜𝐞 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐒𝐩𝐞𝐜𝐢𝐚𝐥𝐢𝐬𝐭𝐬 𝐚𝐧𝐝 𝐥𝐞𝐚𝐫𝐧 𝐚𝐛𝐨𝐮𝐭 𝐭𝐡𝐞 𝐦𝐨𝐬𝐭 𝐫𝐞𝐜𝐞𝐧𝐭 𝐦𝐞𝐭𝐡𝐨𝐝𝐬 𝐚𝐧𝐝 𝐞𝐪𝐮𝐢𝐩𝐦𝐞𝐧𝐭 𝐟𝐨𝐫 𝐚𝐧𝐚𝐥𝐲𝐬𝐢𝐧𝐠 𝐟𝐢𝐧𝐠𝐞𝐫𝐩𝐫𝐢𝐧𝐭𝐬, 𝐐𝐮𝐞𝐬𝐭𝐢𝐨𝐧𝐞𝐝 𝐃𝐨𝐜𝐮𝐦𝐞𝐧𝐭𝐬, 𝐚𝐧𝐝 𝐂𝐫𝐢𝐦𝐞 𝐒𝐜𝐞𝐧𝐞 𝐈𝐧𝐯𝐞𝐬𝐭𝐢𝐠𝐚𝐭𝐢𝐨𝐧, 𝐜𝐫𝐢𝐦𝐞 & 𝐜𝐫𝐢𝐦𝐢𝐧𝐨𝐥𝐨𝐠𝐲 𝐰𝐡𝐢𝐥𝐞 𝐰𝐨𝐫𝐤𝐢𝐧𝐠 𝐨𝐧 𝐲𝐨𝐮𝐫 𝐢𝐧𝐭𝐞𝐫𝐧𝐬𝐡𝐢𝐩.",
    },
    { img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1735581238/msxagupekg0cvdhq4my8.jpg", title: "One Month Online Training on 𝑭𝒐𝒓𝒆𝒏𝒔𝒊𝒄 𝑺𝒄𝒊𝒆𝒏𝒄𝒆 & 𝑪𝒓𝒊𝒎𝒊𝒏𝒐𝒍𝒐𝒈𝒚", name: "𝐘𝐨𝐮 𝐰𝐢𝐥𝐥 𝐡𝐚𝐯𝐞 𝐭𝐡𝐞 𝐜𝐡𝐚𝐧𝐜𝐞 𝐭𝐨 𝐜𝐨𝐥𝐥𝐚𝐛𝐨𝐫𝐚𝐭𝐞 𝐝𝐢𝐫𝐞𝐜𝐭𝐥𝐲 𝐰𝐢𝐭𝐡 𝐨𝐮𝐫 𝐞𝐱𝐩𝐞𝐫𝐢𝐞𝐧𝐜𝐞 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐒𝐩𝐞𝐜𝐢𝐚𝐥𝐢𝐬𝐭𝐬 𝐚𝐧𝐝 𝐥𝐞𝐚𝐫𝐧 𝐚𝐛𝐨𝐮𝐭 𝐭𝐡𝐞 𝐦𝐨𝐬𝐭 𝐫𝐞𝐜𝐞𝐧𝐭 𝐦𝐞𝐭𝐡𝐨𝐝𝐬 𝐚𝐧𝐝 𝐞𝐪𝐮𝐢𝐩𝐦𝐞𝐧𝐭 𝐟𝐨𝐫 𝐚𝐧𝐚𝐥𝐲𝐬𝐢𝐧𝐠 𝐟𝐢𝐧𝐠𝐞𝐫𝐩𝐫𝐢𝐧𝐭𝐬, 𝐐𝐮𝐞𝐬𝐭𝐢𝐨𝐧𝐞𝐝 𝐃𝐨𝐜𝐮𝐦𝐞𝐧𝐭𝐬, 𝐚𝐧𝐝 𝐂𝐫𝐢𝐦𝐞 𝐒𝐜𝐞𝐧𝐞 𝐈𝐧𝐯𝐞𝐬𝐭𝐢𝐠𝐚𝐭𝐢𝐨𝐧, 𝐜𝐫𝐢𝐦𝐞 & 𝐜𝐫𝐢𝐦𝐢𝐧𝐨𝐥𝐨𝐠𝐲 𝐰𝐡𝐢𝐥𝐞 𝐰𝐨𝐫𝐤𝐢𝐧𝐠 𝐨𝐧 𝐲𝐨𝐮𝐫 𝐢𝐧𝐭𝐞𝐫𝐧𝐬𝐡𝐢𝐩." },
    { img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1737916669/zqr29bvok68a2kh9eonn.png", title: "𝐅𝐎𝐑𝐄𝐍𝐒𝐈𝐂 𝐇𝐀𝐍𝐃𝐖𝐑𝐈𝐓𝐈𝐍𝐆 𝐄𝐗𝐀𝐌𝐈𝐍𝐀𝐓𝐈𝐎𝐍 𝐀𝐍𝐃 𝐈𝐃𝐄𝐍𝐓𝐈𝐅𝐈𝐂𝐀𝐓𝐈𝐎𝐍", name: "We are happy to announce that Applied Forensic Research Sciences 🇮🇳 collaboration with College of Criminal Justice, University of San Agustin, Iloilo City, Philippines & Department of Forensic Science, Mangalayatan University, Jabalpur, Madhya Pradesh is organizing 2 Days International Training Program on 𝐅𝐎𝐑𝐄𝐍𝐒𝐈𝐂 𝐇𝐀𝐍𝐃𝐖𝐑𝐈𝐓𝐈𝐍𝐆 𝐄𝐗𝐀𝐌𝐈𝐍𝐀𝐓𝐈𝐎𝐍 𝐀𝐍𝐃 𝐈𝐃𝐄𝐍𝐓𝐈𝐅𝐈𝐂𝐀𝐓𝐈𝐎𝐍 ⚖️🔎🕵️‍♂️" },
    { img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1735581571/ughpbsembee0fkixqerp.jpg", title: "1 Day International Workshop", name: "𝑨𝒓𝒆 𝒚𝒐𝒖 𝒂 𝒔𝒕𝒖𝒅𝒆𝒏𝒕 & 𝒑𝒓𝒐𝒇𝒆𝒔𝒔𝒊𝒐𝒏𝒂𝒍 𝒐𝒇 𝑭𝒐𝒓𝒆𝒏𝒔𝒊𝒄 𝑺𝒄𝒊𝒆𝒏𝒄𝒆, 𝑪𝒚𝒃𝒆𝒓 𝒇𝒐𝒓𝒆𝒏𝒔𝒊𝒄, 𝑫𝒊𝒈𝒊𝒕𝒂𝒍 𝒇𝒐𝒓𝒆𝒏𝒔𝒊𝒄 𝑺𝒕𝒖𝒅𝒊𝒆𝒔? 🤔🌐 🎓🕵️🔎Join us for the upcoming 1 Day International Workshop on 𝑰𝒏𝒏𝒐𝒗𝒂𝒕𝒊𝒏𝒈 𝑭𝒐𝒓𝒆𝒏𝒔𝒊𝒄 𝑺𝒄𝒊𝒆𝒏𝒄𝒆 𝒘𝒊𝒕𝒉 𝑪𝒐𝒎𝒑𝒖𝒕𝒂𝒕𝒊𝒐𝒏𝒂𝒍 𝒂𝒏𝒅 𝑴𝒐𝒍𝒆𝒄𝒖𝒍𝒂𝒓 𝑻𝒆𝒄𝒉𝒏𝒊𝒒𝒖𝒆𝒔: 𝑩𝒓𝒊𝒅𝒈𝒊𝒏𝒈 𝑪𝒚𝒃𝒆𝒓𝒔𝒆𝒄𝒖𝒓𝒊𝒕𝒚 𝒂𝒏𝒅 𝑷𝒓𝒆𝒄𝒊𝒔𝒊𝒐𝒏 𝑴𝒆𝒅𝒊𝒄𝒊𝒏𝒆 organized by 𝐀𝐩𝐩𝐥𝐢𝐞𝐝 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐑𝐞𝐬𝐞𝐚𝐫𝐜𝐡 𝐒𝐜𝐢𝐞𝐧𝐜𝐞𝐬, 𝐈𝐧𝐝𝐢𝐚 🇮🇳" },
    { img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1732978446/piglfucfao9pnrq2ean4.jpg", title: "𝗔𝗱𝘃𝗮𝗻𝗰𝗲 𝗙𝗼𝗿𝗲𝗻𝘀𝗶𝗰 𝗙𝗶𝗻𝗴𝗲𝗿𝗽𝗿𝗶𝗻𝘁 𝗘𝘅𝗮𝗺𝗶𝗻𝗮𝘁𝗶𝗼𝗻 & 𝗔𝗻𝗮𝗹𝘆𝘀𝗶𝘀", name: "We are happy to announce that 𝐀𝐩𝐩𝐥𝐢𝐞𝐝 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐒𝐜𝐢𝐞𝐧𝐜𝐞 𝐋𝐚𝐛𝐨𝐫𝐚𝐭𝐨𝐫𝐲 🇮🇳 is organizing 𝐎𝐧𝐞 𝐌𝐨𝐧𝐭𝐡 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐒𝐜𝐢𝐞𝐧𝐜𝐞 𝐈𝐧𝐭𝐞𝐫𝐧𝐬𝐡𝐢𝐩 𝐏𝐫𝐨𝐠𝐫𝐚𝐦𝐦𝐞 on 𝗔𝗱𝘃𝗮𝗻𝗰𝗲 𝗙𝗼𝗿𝗲𝗻𝘀𝗶𝗰 𝗙𝗶𝗻𝗴𝗲𝗿𝗽𝗿𝗶𝗻𝘁 𝗘𝘅𝗮𝗺𝗶𝗻𝗮𝘁𝗶𝗼𝗻 & 𝗔𝗻𝗮𝗹𝘆𝘀𝗶𝘀 🕵️‍♂️🕵️‍♂️🔎" },
    { img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1735580888/zwty5tdraz2abxzwduzb.jpg", title: "𝐓𝐡𝐞 𝐂𝐨𝐦𝐩𝐫𝐞𝐡𝐞𝐧𝐬𝐢𝐨𝐧 𝐨𝐟 𝐄𝐒𝐃𝐀𝟐: 𝐂𝐨𝐦𝐩𝐨𝐧𝐞𝐧𝐭𝐬 𝐚𝐧𝐝 𝐌𝐞𝐜𝐡𝐚𝐧𝐢𝐬𝐦", name: "The Questioned Document Training Program provides a hands-on platform for police officers, forensic enthusiasts, educators, and students. Emphasizing practical knowledge, expert-led sessions deliver comprehensive understanding of ESDA and Regarding development of indentation impressions its Forensic Practical applications. Participants gain real-world insights through interactive simulations, case studies, enhancing investigative skills and crime-solving capabilities." },
    { img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1731772877/ou0luwdqey1y2fwpmvfb.jpg", title: "𝐂𝐲𝐛𝐞𝐫 𝐒𝐞𝐜𝐮𝐫𝐢𝐭𝐲 𝐚𝐧𝐝 𝐃𝐢𝐠𝐢𝐭𝐚𝐥 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜𝐬", name: "🎓🕵️🔎Join us for the upcoming Practical Based Online Training Program On 𝐂𝐲𝐛𝐞𝐫 𝐒𝐞𝐜𝐮𝐫𝐢𝐭𝐲 𝐚𝐧𝐝 𝐃𝐢𝐠𝐢𝐭𝐚𝐥 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜𝐬 🌏🌐💻 organized by 𝐀𝐩𝐩𝐥𝐢𝐞𝐝 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐑𝐞𝐬𝐞𝐚𝐫𝐜𝐡 𝐒𝐜𝐢𝐞𝐧𝐜𝐞𝐬🇮🇳. 𝗔.𝗙.𝗥.𝗦 invites enthusiastic learners to learn and gain the depth knowledge of the Digital Forensics & Cyber Security with hands on practical knowledge 📝 🕵🏻‍♂️ at the One Month Online Training Programme. Grab this golden opportunity ✨✨✨" },
    { img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1727614292/kzhqlzznrvwgjrx9uh7n.jpg", title: "AFRS Hub: Premier Forensic Science Training Programs", name: "We offer a wide range of online short-term courses, designed for forensic enthusiasts, students, and professionals. Gain practical insights through expert-led training sessions covering forensic medicine, crime scene investigation, digital forensics, forensic anthropology, and much more." },
    { img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1732978333/rmdybbld5jnwnu4uwguu.png", title: "𝐂𝐑𝐈𝐌𝐈𝐍𝐀𝐋 𝐏𝐒𝐘𝐂𝐇𝐎𝐋𝐎𝐆𝐘", name: "Do you often wonder what goes on inside a criminal’s mind before and after a crime is committed? Do you ever wonder how crime can be reduced or how criminals can be rehabilitated? We are happy to announce that 𝐀𝐩𝐩𝐥𝐢𝐞𝐝 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐑𝐞𝐬𝐞𝐚𝐫𝐜𝐡 𝐒𝐜𝐢𝐞𝐧𝐜𝐞𝐬, 𝐈𝐧𝐝𝐢𝐚 🇮🇳 is organizing 2 Days National Workshop on 𝐂𝐑𝐈𝐌𝐈𝐍𝐀𝐋 𝐏𝐒𝐘𝐂𝐇𝐎𝐋𝐎𝐆𝐘" },
    { img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1732978446/piglfucfao9pnrq2ean4.jpg", title: "𝗔𝗱𝘃𝗮𝗻𝗰𝗲 𝗙𝗼𝗿𝗲𝗻𝘀𝗶𝗰 𝗙𝗶𝗻𝗴𝗲𝗿𝗽𝗿𝗶𝗻𝘁 𝗘𝘅𝗮𝗺𝗶𝗻𝗮𝘁𝗶𝗼𝗻 & 𝗔𝗻𝗮𝗹𝘆𝘀𝗶𝘀", name: "We are happy to announce that 𝐀𝐩𝐩𝐥𝐢𝐞𝐝 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐒𝐜𝐢𝐞𝐧𝐜𝐞 𝐋𝐚𝐛𝐨𝐫𝐚𝐭𝐨𝐫𝐲 🇮🇳 is organizing 𝐎𝐧𝐞 𝐌𝐨𝐧𝐭𝐡 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐒𝐜𝐢𝐞𝐧𝐜𝐞 𝐈𝐧𝐭𝐞𝐫𝐧𝐬𝐡𝐢𝐩 𝐏𝐫𝐨𝐠𝐫𝐚𝐦𝐦𝐞 on 𝗔𝗱𝘃𝗮𝗻𝗰𝗲 𝗙𝗼𝗿𝗲𝗻𝘀𝗶𝗰 𝗙𝗶𝗻𝗴𝗲𝗿𝗽𝗿𝗶𝗻𝘁 𝗘𝘅𝗮𝗺𝗶𝗻𝗮𝘁𝗶𝗼𝗻 & 𝗔𝗻𝗮𝗹𝘆𝘀𝗶𝘀 🕵️‍♂️🕵️‍♂️🔎" },
    { img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1731772758/bqy7hvz4csi1ttgihra2.png", title: "𝐅𝐎𝐑𝐄𝐍𝐒𝐈𝐂 𝐁𝐀𝐋𝐋𝐈𝐒𝐓𝐈𝐂𝐒", name: "We are happy to announce that 𝐀𝐩𝐩𝐥𝐢𝐞𝐝 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐑𝐞𝐬𝐞𝐚𝐫𝐜𝐡 𝐒𝐜𝐢𝐞𝐧𝐜𝐞𝐬, 𝐈𝐧𝐝𝐢𝐚 🇮🇳 is organizing 3 Days National Professional Training Program on 𝐅𝐎𝐑𝐄𝐍𝐒𝐈𝐂 𝐁𝐀𝐋𝐋𝐈𝐒𝐓𝐈𝐂𝐒 Training Highlights: 𝑰𝒏𝒕𝒓𝒐𝒅𝒖𝒄𝒕𝒊𝒐𝒏 𝒐𝒇 𝑭𝒐𝒓𝒆𝒏𝒔𝒊𝒄 𝑩𝒂𝒍𝒍𝒊𝒔𝒕𝒊𝒄𝒔. 𝑭𝒊𝒓𝒆𝒂𝒓𝒎𝒔 𝑰𝒏𝒋𝒖𝒓𝒊𝒆𝒔. 𝑮𝒖𝒏𝒔𝒉𝒐𝒕 𝑹𝒆𝒔𝒊𝒅𝒖𝒆𝒔. 𝑹𝒆𝒄𝒐𝒏𝒔𝒕𝒓𝒖𝒄𝒕𝒊𝒐𝒏 𝒐𝒇 𝑺𝒉𝒐𝒐𝒕𝒊𝒏𝒈 𝑰𝒏𝒄𝒊𝒅𝒆𝒏𝒄𝒆. 𝑳𝒂𝒃𝒐𝒓𝒂𝒕𝒐𝒓𝒚 𝑬𝒙𝒂𝒎𝒊𝒏𝒂𝒕𝒊𝒐𝒏 𝒐𝒇 𝑭𝒊𝒓𝒆𝒂𝒓𝒎𝒔. 𝑴𝒂𝒊𝒏 𝑻𝒐𝒐𝒍𝒔 𝒂𝒏𝒅 𝑻𝒆𝒄𝒉𝒏𝒊𝒒𝒖𝒆𝒔 𝑼𝒔𝒆𝒅 𝒊𝒏 𝑭𝒐𝒓𝒆𝒏𝒔𝒊𝒄 𝑩𝒂𝒍𝒍𝒊𝒔𝒕𝒊𝒄𝒔 & 𝑹𝒆𝒑𝒐𝒓𝒕 𝒘𝒓𝒊𝒕𝒊𝒏𝒈." },
    { img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1729173770/ssesjhnenctjcpu1fvdp.jpg", title: "𝐃𝐍𝐀 𝐅𝐈𝐍𝐆𝐄𝐑𝐏𝐑𝐈𝐍𝐓𝐈𝐍𝐆 𝐓𝐄𝐂𝐇𝐍𝐈𝐐𝐔𝐄𝐒 𝐈𝐍 𝐅𝐎𝐑𝐄𝐍𝐒𝐈𝐂 𝐈𝐍𝐕𝐄𝐒𝐓𝐈𝐆𝐀𝐓𝐈𝐎𝐍", name: "𝑮𝒆𝒕 𝒕𝒓𝒂𝒊𝒏𝒆𝒅 𝒃𝒚 𝒕𝒉𝒆 𝒆𝒙𝒑𝒆𝒓𝒕𝒔 𝒘𝒊𝒕𝒉 𝒐𝒖𝒓 𝒑𝒓𝒂𝒄𝒕𝒊𝒄𝒂𝒍 𝒃𝒂𝒔𝒆𝒅 𝒎𝒐𝒔𝒕 𝒂𝒅𝒗𝒂𝒏𝒄𝒆 𝑻𝒓𝒂𝒊𝒏𝒊𝒏𝒈 𝑺𝒆𝒔𝒔𝒊𝒐𝒏 👮🏼‍♀️ 🎓🕵️🔎Join us for the upcoming One month Training Program on 𝐃𝐍𝐀 𝐅𝐈𝐍𝐆𝐄𝐑𝐏𝐑𝐈𝐍𝐓𝐈𝐍𝐆 𝐓𝐄𝐂𝐇𝐍𝐈𝐐𝐔𝐄𝐒 𝐈𝐍 𝐅𝐎𝐑𝐄𝐍𝐒𝐈𝐂 𝐈𝐍𝐕𝐄𝐒𝐓𝐈𝐆𝐀𝐓𝐈𝐎𝐍 ⚖️🥼🧬 organized by 𝐀𝐩𝐩𝐥𝐢𝐞𝐝 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐑𝐞𝐬𝐞𝐚𝐫𝐜𝐡 𝐒𝐜𝐢𝐞𝐧𝐜𝐞𝐬, 𝐈𝐧𝐝𝐢𝐚 🇮🇳" },
    { img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1727609466/iaqebuiuycwejcdytebp.jpg", title: "Mega Internship Opportunity", name: "In this internship, you will learn about the origins and importance of forensic science, the various domains within the field, and how you can build a future in this domain." },
    { img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1731424143/xpkshaopq2yx4o2vuqrf.jpg", title: "𝐅𝐎𝐑𝐄𝐍𝐒𝐈𝐂 𝐒𝐎𝐈𝐋 𝐒𝐂𝐈𝐄𝐍𝐂𝐄 𝐀𝐍𝐃 𝐆𝐄𝐎𝐋𝐎𝐆𝐘", name: "𝐀.𝐅.𝐑.𝐒 invites enthusiastic learners to learn and gain the depth knowledge of 𝑨𝑵𝑨𝑳𝒀𝑺𝑰𝑺, 𝑪𝑯𝑨𝑹𝑨𝑪𝑻𝑬𝑹𝑰𝒁𝑨𝑻𝑰𝑶𝑵 𝑨𝑵𝑫 𝑪𝑶𝑴𝑷𝑨𝑹𝑰𝑺𝑶𝑵 𝑶𝑭 𝑺𝑶𝑰𝑳 𝑻𝑹𝑨𝑪𝑬𝑺 𝑨𝑵𝑫 𝑺𝑶𝑰𝑳 𝑷𝑹𝑶𝑭𝑰𝑳𝑰𝑵𝑮 in the field of Forensic Sciences. Grab this golden opportunity by registering yourself for the session." },
    { img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1729516218/xtgcfueguxs7d1xi0enk.png", title: "𝐆𝐚𝐢𝐭 𝐀𝐧𝐚𝐥𝐲𝐬𝐢𝐬: 𝐇𝐮𝐦𝐚𝐧 𝐈𝐝𝐞𝐧𝐭𝐢𝐟𝐢𝐜𝐚𝐭𝐢𝐨𝐧 𝐟𝐫𝐨𝐦 𝐁𝐥𝐮𝐫𝐫𝐞𝐝 𝐂𝐂𝐓𝐕 𝐅𝐨𝐨𝐭𝐚𝐠𝐞𝐬", name: "We are thrilled to announce a collaborative event between Applied Forensic Research Sciences, India 🇮🇳, and Chandra Forensic Science Lab, Chandigarh, as they organize a 2-day National Compact Training Program on “Gait Analysis: Human Identification from Blurred CCTV Footages.” This specialized program will cover the introduction to DVR and CCTV footages, explore solutions when photo comparisons fail, and delve into video sample recording specifically for gait analysis. Participants will learn to analyze gait patterns and compare questioned and specimen videos." },
    { img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1730307178/dxudns2geinolkdfz34q.jpg", title: "𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐒𝐜𝐢𝐞𝐧𝐜𝐞 𝐌𝐂𝐐 𝐓𝐞𝐬𝐭 𝐒𝐞𝐫𝐢𝐞𝐬", name: "🧠 𝐓𝐞𝐬𝐭 𝐲𝐨𝐮𝐫 𝐤𝐧𝐨𝐰𝐥𝐞𝐝𝐠𝐞 𝐰𝐢𝐭𝐡 𝐭𝐡𝐞 𝐀.𝐅.𝐑.𝐒 𝐔𝐩𝐜𝐨𝐦𝐢𝐧𝐠 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐒𝐜𝐢𝐞𝐧𝐜𝐞 𝐌𝐂𝐐 𝐓𝐞𝐬𝐭 𝐒𝐞𝐫𝐢𝐞𝐬🏆 Ready to challenge yourself? Greetings from 𝗔𝗽𝗽𝗹𝗶𝗲𝗱 𝗙𝗼𝗿𝗲𝗻𝘀𝗶𝗰 𝗥𝗲𝘀𝗲𝗮𝗿𝗰𝗵 𝗦𝗰𝗶𝗲𝗻𝗰𝗲𝘀 🇮🇳. 🅰️🅵🆁🆂 brings you this amazing opportunity to join the upcoming 𝐌𝐨𝐜𝐤 𝐓𝐞𝐬𝐭 𝐒𝐞𝐫𝐢𝐞𝐬." },
    { img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1727610650/cv1z3yvzbeldhqcfhxpz.jpg", title: "One-Month Online Training Program on Forensic Medicine & Toxicology", name: "Dive into the world of forensic medicine and toxicology with this comprehensive one-month training program. Ideal for students and professionals in forensic sciences, this course focuses on topics such as poison classification, forensic toxicological evidence, and clinical toxicology. Participants will gain hands-on experience through case discussions and receive a certificate upon completion. The program is conducted online thrice weekly, providing valuable insights into forensic practices." },
    { img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1727610413/tkdzqhzoab4bsshtcdil.jpg", title: "One-Month Online Training Program on Forensic Biology & Serology", name: "This one-month online training offers an in-depth exploration of forensic biology and serology, designed for forensic enthusiasts, students, and professionals. The course covers key areas such as crime scene investigation, examination of forensic evidence, and serological analysis. Participants will benefit from live case studies, expert guest lectures, and a training certificate upon completion. Sessions are held three times a week via Google Meet." },
    { img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1727609961/yag7lo0lorabeazgsowv.png", title: "Reel Making Competition Alert!", name: "𝗔𝗽𝗽𝗹𝗶𝗲𝗱 𝗙𝗼𝗿𝗲𝗻𝘀𝗶𝗰 𝗥𝗲𝘀𝗲𝗮𝗿𝗰𝗵 𝗦𝗰𝗶𝗲𝗻𝗰𝗲𝘀 is thrilled to announce an exciting National Level Reel Making Competition on The Forensic Lens! 📹🎉" },
    { img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1725270819/fj1ehc8s2c3ngdpz9nks.jpg", title: "𝗖𝘆𝗯𝗲𝗿 𝗦𝗲𝗰𝘂𝗿𝗶𝘁𝘆 & 𝗗𝗶𝗴𝗶𝘁𝗮𝗹 𝗙𝗼𝗿𝗲𝗻𝘀𝗶𝗰𝘀", name: "🎓🕵️🔎Join us for the upcoming 3 Days International Workshop on 𝗖𝘆𝗯𝗲𝗿 𝗦𝗲𝗰𝘂𝗿𝗶𝘁𝘆 & 𝗗𝗶𝗴𝗶𝘁𝗮𝗹 𝗙𝗼𝗿𝗲𝗻𝘀𝗶𝗰𝘀: 𝗔𝗻 𝗜𝗻𝘀𝗶𝗴𝗵𝘁 𝗩𝗶𝗲𝘄 on September 08 to 10, 2024, organized by 𝐀𝐩𝐩𝐥𝐢𝐞𝐝 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐑𝐞𝐬𝐞𝐚𝐫𝐜𝐡 𝐒𝐜𝐢𝐞𝐧𝐜𝐞𝐬, 𝐈𝐧𝐝𝐢𝐚 🇮🇳" },
  ];
  return (
    <div className="container">
      <h1 className={`${style.h1} text-center`}>Successful Events</h1>
      {cardImages.map((item) => {
        return (
          <div
            className={`row border border-1 my-5 mx-2 rounded-2 ${style.card_body}`}
          >
            <div className={`col-lg-2 col-md-3 ${style.images}`}>
              <img src={`${item.img}`} />
            </div>
            <div className={`col-md-9 p-4 ${style.intro}`}>
              <h4 className="fw-bold">{item.title}</h4>
              <p>{item.name}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Completed;
