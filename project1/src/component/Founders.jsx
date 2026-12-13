import React from "react";
import "./Founders.css";
import { FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa";
function Founders() {
  const specialMember = [{ img: "https://www.appliedforensicresearchsciences.in/static/media/mehgaJain.dc2f4d7e0487ba5fdb92.png", name: "Ms. Megha Jain", pre: "Secretary" },{ img: "https://www.appliedforensicresearchsciences.in/static/media/shrutikaSingla.062f08e3810c9b8ad4fc.png", name: "Ms. Shrutika Singla", pre: "Joint Secretary" },{ img: "https://www.appliedforensicresearchsciences.in/static/media/abhishekShah.d36d6e555a3ec3bc0821.png", name: "Mr. Abhishek Shah", pre: "Treasurer" }];
  return (
    <div className="container">
      {/* Header Image */}
      <div className="text-center my-4 founder">
        <img
          src="https://www.appliedforensicresearchsciences.in/static/media/founderHeader.a5fdef48da371e8e6fd2.png"
          alt="Our Founders"
          id="headerImg"
        />
      </div>

      {/* Founders */}
      <div className="profileStyle">
        <div className="snip">
          <img src="https://www.appliedforensicresearchsciences.in/static/media/rakesh-mia.90743ec258a73b3abc19.png" />
          <div className="intro1">
            <p>
              Mr. Rakesh <span>Mia</span>
            </p>
            <hr />
            <div className="founder_title">
              B.Sc, M.Sc Forensic <br /> Science, PGDCA
              <br />
              <br />
              "Let's take a step closer to "
              <div>
                <a href="https://www.facebook.com/rakesh.mia.144">
                  <FaFacebook />
                </a>
                <a href="https://www.instagram.com/rakesh_mia/?utm_medium=copy_link">
                  <FaInstagram />
                </a>
                <a href="https://in.linkedin.com/in/rakesh-mia%F0%9F%87%AE%F0%9F%87%B3-2b9787182">
                  <FaLinkedin />
                </a>
              </div>
            </div>
          </div>
          <div className="bg-dark py-1 text-center text-white">
            <h4>President</h4>
          </div>
        </div>
        <div className="snip">
          <img src="https://www.appliedforensicresearchsciences.in/static/media/vijay-panchal.ceb3ce3cae5165ca19b5.png" />
          <div className="intro1">
            <p>
              Mr. Vijay <span>Panchal</span>
            </p>
            <hr />
            <div className="founder_title">
              B.Sc, M.Sc Forensic
              <br /> Science, PGDCA, PGDCSP
              <br />
              <br />
              "make india better"
              <div>
                <a href="https://www.facebook.com/profile.php?id=100017360178631">
                  <FaFacebook />
                </a>
                <a href=" https://instagram.com/vijay_panchal9977?utm_medium=copy_link">
                  <FaInstagram />
                </a>
                <a href="https://in.linkedin.com/in/vijay-panchal-8631261b0">
                  <FaLinkedin />
                </a>
              </div>
            </div>
          </div>
          <div className="bg-dark py-1 text-center text-white">
            <h4>Vice President</h4>
          </div>
        </div>
      </div>

      {/* Special Members */}
      <div className="text-center">
        <p className="heading my-5" id="splMem">
          Special Members
        </p>
        <div className="row justify-content-center g-1 p-md-3">
          {specialMember.map(item=><div className="col-md-4">
            <figure className="memCard text-center">
              <div className="profile-image">
                <img
                  src={item.img}
                  alt="Ms. Megha Jain"
                  className="img-fluid"
                />
              </div>
              <figcaption>
                <h4>{item.name}</h4>
                <h5>{item.pre}</h5>
              </figcaption>
            </figure>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}

export default Founders;
