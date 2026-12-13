import React from "react";
import "./Articles.css";
function Articles() {
  const cardName = [
    {
      image: 'https://res.cloudinary.com/drrzakkgo/image/upload/v1743712759/fgislbxkihsvxgas2vya.jpg',
      title:
        "Advantages of Forensic Anthropology and Entomology to Human Beings",
      author: "Dr Avinash Bhagwat",
    },
    { image: "https://res.cloudinary.com/drrzakkgo/image/upload/v1743711997/r8kmucrsuh6jw8qdgjli.jpg", title: "Forensic Anthropology: The Study of Human Bones", author: "Ms. Harsha vardhan Dasari Msc forensic science student" },
    { image: "https://res.cloudinary.com/drrzakkgo/image/upload/v1743710726/skqwefkamur95shwhj93.jpg", title: "Advancing Forensic Anthropology in Disaster Victim Identification Innovations, Challenges, and Future Directions", author: "AFRS volunteer" },
    { image: "	https://res.cloudinary.com/drrzakkgo/image/upload/v1743709502/oqbnvsqgwmeanhpjij3m.jpg", title: "DISASTER VICTIM IDENTIFICATION THROUGH FORENSIC ANTHROPOLOGY", author: "Shanu Pawar Postgraduate" },
    { image: "https://res.cloudinary.com/drrzakkgo/image/upload/v1743661624/ny11g2vkup8crkygqk1r.jpg", title: "Postmortem modifications of skeletal remains", author: "Sanskriti Singh [UG Student] Amity Institute of Forensic Sciences Amity University Noida, AUUP" },
    { image: "	https://res.cloudinary.com/drrzakkgo/image/upload/v1743192404/ih0tf2v9yl4nqcvut2uv.jpg", title: "FORENSIC ODONTOLOGY: A CONTEMPORARY VIEWPOINT", author: "Ms. Hima Shaheed Assistant Professor, SRIHER, Chennai" },
    { image: "	https://res.cloudinary.com/drrzakkgo/image/upload/v1741459399/ks7hdtx7t4xfppduuywn.png", title: "The Use of Insect Evidence in Crime Scene Relocation", author: "Ms. Sakshi Alex  M.Sc. Forensic Science  Parul University" },
    { image: "https://res.cloudinary.com/drrzakkgo/image/upload/v1739633886/kkbeljkjhi0vdvkspc7b.jpg", title: "MODERN TOOLS FOR CRIME SCENE INVESTIGATION", author: "Syed Anamta Abbas Taqvi Pursuing Msc. Forensic Science (Sem - 2) SHUATS, Allahabad, UP" },
    { image: "https://res.cloudinary.com/drrzakkgo/image/upload/v1737287525/Screenshot_2025-01-19_172031_s8jzpz.png", title: "Intersection of Digital Forensics with Cybersecurity and emerging technologies", author: "Mr. Aditya Paikra" },
    { image: "https://res.cloudinary.com/drrzakkgo/image/upload/v1737286214/blackshades-showcase_image-2-a-6856_n05fjy.jpg", title: "The Evolution of Malware: Trends and Forensic Response", author: "Mr. Nitesh Kumar Khatua Masters in Criminology Jharkhand Raksha Shakti University, Ranchi Jharkhand" },
    {
      title: "CYBERSECURITY: CHALLENGES, DEVELOPMENTS, AND OPPORTUNITIES IN 2024",
      image: "https://res.cloudinary.com/drrzakkgo/image/upload/v1737285136/Cyber-Security-Icon-Concept-2-1-1024x632_wawlrd.jpg",
      author: "Mullai Malar K, B.Sc.(FS) G.T.N. Arts College (Autonomous), Dindigul, Tamilnadu",
      link: "/ArticlePage/678cdbed812b9a324907ae42"
    },
    {
      title: "FORENSIC ONYCHOLOGY",
      image: "https://res.cloudinary.com/drrzakkgo/image/upload/v1737018675/gkiknbtp0zcnxykmzubv.jpg",
      author: "Ms. Bhuvaneshwari P, Mr. Mohan S",
      link: "/ArticlePage/6788ce6b416e9f5034b78553"
    },
    {
      title: "The Ramifications of Inadequate Management of DNA Evidence",
      image: "https://res.cloudinary.com/drrzakkgo/image/upload/v1704721522/b2biusxzsqk68nd3zbpr.jpg",
      author: "Ms. Laila Alqallaf, Kuwait Criminal laboratory, Intern ID: AFRS_OTP_ DNAFP 24_07",
      link: "/ArticlePage/6741bf42db1f6469b5142995"
    },
    {
      title: "Forensic Medicine and Toxicology: Advances in Post-Mortem Toxicology",
      image: "https://res.cloudinary.com/drrzakkgo/image/upload/v1729858005/vsgx0uvrquofntomuxov.jpg",
      author: "Ms. Iqra Mubeen Bala (UGC-SRF), University of Mysore",
      link: "/ArticlePage/671b8be45a7945e11dd9a5ea"
    },
    {
      title: "Case Report On Forensic Ballistics",
      image: "https://i.postimg.cc/KzKWk6mj/images-1.jpg",
      author: "Dr. Pradeep Gangadhar Dixit, Symbiosis Medical College for Women, Pune",
      link: "/ArticlePage/6711eb208179145328b4f910"
    },
    {
      title: "The Significance of Ballistics in Forensic Medicine: A Comprehensive Review",
      image: "https://res.cloudinary.com/drrzakkgo/image/upload/v1727285482/vdgh6jexegs1j8mtcekg.png",
      author: "Dr. Md Wasim Momin, SCB Medical College and Hospital, Odisha",
      link: "/ArticlePage/66f44942ae87ddb4d1520f4f"
    },
    {
      title: "DEATH DUE TO SHOTGUN INJURY: CASE REVIEW",
      image: "https://res.cloudinary.com/drrzakkgo/image/upload/v1726753508/cigac3gl4ku18p7tmfxu.png",
      author: "Dr. Ravi Kumar R",
      link: "/ArticlePage/66ec2b868cc8423357a5714f"
    },
    {
      title: "Cutting Edge: Harnessing Machine Learning for Advanced Insurance Fraud Detection",
      image: "https://i.postimg.cc/GtMK9cVS/images-7.jpg",
      author: "Mr. JASPREET SINGH (Intern)",
      link: "/ArticlePage/66ae5939004b6af8a7760c95"
    },
    {
      title: "UNVEILING THE INTERCONNECTION BETWEEN MUTUAL FUND FRAUD AND INSURANCE FRAUD: A COMPREHENSIVE ANALYSIS",
      image: "https://res.cloudinary.com/drrzakkgo/image/upload/v1720612257/kdfgggc80o3y5dxyyzip.jpg",
      author: "Ms Ambika Patil",
      link: "/ArticlePage/668e75f176aca2253453aed0"
    },
    {
      title: "Forensic Analysis of New Psychoactive Substances: Emerging Trends Investigative Techniques and Legal policies",
      image: "https://res.cloudinary.com/drrzakkgo/image/upload/v1714726591/navkrwgsptevqxf4ddpj.png",
      author: "Ms. Divya Rathi",
      link: "/ArticlePage/6634aa9967a02b21b7f151f2"
    },
    {
      title: "[Report] FORENSIC BIOLOGY & SEROLOGY",
      image: "https://i.postimg.cc/cL6JbKrV/logo.jpg",
      author: "Mr. Alisha Aslam",
      link: "/ArticlePage/661b907096ad78158a02a98d"
    },
    {
      title: "[Report] Partial Fulfillment of Requirements for Certificate of the Internship Program",
      image: "https://i.postimg.cc/cL6JbKrV/logo.jpg",
      author: "Ms. Jeslin Joseph",
      link: "/ArticlePage/661b8f6296ad78158a02a98c"
    },
    {
      title: "ALL  ABOUT CANINE FORENSICS",
      image: "https://res.cloudinary.com/drrzakkgo/image/upload/v1708084671/otbgengx89ohf9gw3yjc.jpg",
      author: "Mr Karam Raj Rai",
      link: "/ArticlePage/65cf4f8d9fb84896b3534a4e"
    },
    {
      title: "NEW APPROACH OF CRIME SCENE INVESTIGATION - IN 21st CENTURY",
      image: "https://res.cloudinary.com/drrzakkgo/image/upload/v1704721522/b2biusxzsqk68nd3zbpr.jpg",
      author: "Ms. Raaga Maalika Kothuru",
      link: "/ArticlePage/659bfdf0b1c49a0a3c6bc4a6"
    },
    {
      title: "The Current Scenario of Forensic Physics in India: Unveiling the Intersection of Science and Justice",
      image: "https://res.cloudinary.com/drrzakkgo/image/upload/v1703154729/r7swwk1do3atrvozgwdr.jpg",
      author: "Ms. Vaishnavi .S. Gode",
      link: "/ArticlePage/6584170c3137c0caa54df7f2"
    },
    {
      title: "DIFFERENT TYPES OF SKETCHING IN CRIME SCENE",
      image: "https://res.cloudinary.com/drrzakkgo/image/upload/v1685297264/iahkpw9hozh7fyjhyeln.jpg",
      author: "Ms Mayuri Bisht [AFRS Intern (IP2314)]",
      link: "/ArticlePage/64739a3c14e8483f3f3e6ea0"
    },
    {
      title: "GAIT PATTERN EXAMINATION",
      image: "https://i.postimg.cc/vHmVjGfN/Notes-230219-130919-269.jpg",
      author: "Mr. Vincent Junior Ndlovu",
      link: "/ArticlePage/63f1fbdb7115e3c80860f940"
    },
    {
      title: "DIATOMS - A GAME CHANGER",
      image: "https://i.postimg.cc/yNzthb4P/edit.jpg",
      author: "Mr. Manisha Rajendrabhai Bodgal",
      link: "/ArticlePage/63f1ebe144022a290a4f5e8c"
    },
    {
      title: "DIFFERENT METHODS OF CHEILOSCOPY EXAMINATION",
      image: "https://i.postimg.cc/DwJbv5CQ/Notes-230219-130836-2ce.jpg",
      author: "Mr. Kundal Andrew Ruguebe",
      link: "/ArticlePage/63f1e41c44022a290a4f5e8b"
    },
    {
      title: "CRIME SCENE SEARCH METHODS",
      image: "https://i.postimg.cc/0N7Mmj1b/Notes-230219-130618-078.jpg",
      author: "Ms. Kashish Goyal",
      link: "/ArticlePage/63f1e06744022a290a4f5e8a"
    },
    {
      title: "Nanotechnology in Forensic Science",
      image: "https://i.postimg.cc/SsxwzZnR/image.png",
      author: "Mr. Abhishek Shashikant Zarkar",
      link: "/ArticlePage/63f1dbff44022a290a4f5e89"
    },
    {
      title: "Fuming methods for Detection of Latent Fingerprints",
      image: "https://i.postimg.cc/15CvXTFT/20221026-112102.jpg",
      author: "Ms Aishiki Sadhukhan",
      link: "/ArticlePage/6358d57385d5974a403c9a35"
    },
    {
      title: "Psychology POV: Movie – Udta Punjab",
      image: "https://i.postimg.cc/mgdntZnG/a1.jpg",
      author: "Ms. Siddhi Upadhyay",
      link: "/ArticlePage/628f249ae52cb24e891df3e3"
    },
    {
      title: "FINGERPRINT ANALYSIS REPORT",
      image: "https://i.postimg.cc/4y6YW1R5/art4.jpg",
      author: "Ms. Disha Biswas",
      link: "/ArticlePage/62473384ecd292219607b500"
    },
    {
      title: "Fingerprints Development Techniques",
      image: "https://i.postimg.cc/nzQjDJdN/art3.jpg",
      author: "Ms. Shrutika Singla",
      link: "/ArticlePage/6247325c6922eb6585c1cbba"
    },
    {
      title: "DIGITAL FORENSIC AND CYBERCRIME",
      image: "https://i.postimg.cc/NFqy8zSF/art2.jpg",
      author: "Ms. Pallavi S Bhumbar",
      link: "/ArticlePage/62472cd36922eb6585c1cbb8"
    },
    {
      title: "VIRTUAL JUSTICE SYSTEM IN INDIA AN OPPORUTNITY OR DANGER",
      image: "https://i.postimg.cc/HLn7T5bY/art1.jpg",
      author: "Ms. Anushka Mukherjee",
      link: "/ArticlePage/624726f7ecd292219607b4ff"
    }
  
  ];
  return (
    <div className="container">
      <div className="artImg ">
        <img
          src="	https://www.appliedforensicresearchsciences.in/static/media/art.de301b8c56c0c9d363ca.jpg
"
          alt="Decorative header showing study materials"
          className="header-image"
        />
      </div>
      
      <div className="row row-cols-1 row-cols-md-3 g-4 my-3">
        {cardName.map(item=><div className="col">
          <a href="" style={{ textDecoration: "none" }}>
            <div className="card article-card rounded-2">
              <img
                src={item.image}
                className="card-image-top rounded-2"
                alt={item.title}
              />
              <div className="card-body">
                <h5 className="card-title">
            {item.title}
                </h5>
              </div>
              <div className="card-footer">
                <small className="text-muted">
                  Written by: <strong>{item.author}</strong>
                </small>
              </div>
            </div>
          </a>
        </div>
        )} 
      </div>
    </div>
  );
}

export default Articles;

{
 
}
