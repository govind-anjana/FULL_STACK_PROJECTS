import React from "react";
import {Link} from 'react-router-dom'
const mcqTopics = [
  {
    id: '67f24c99bb7caa147466d5f2',
    title: 'Wild Life Forensic Science',
    image: 'https://res.cloudinary.com/drrzakkgo/image/upload/v1743932537/tamkri1zig8pqrenn2ny.png',
    questions: 30,
  },
  {
    id: '67cf0580eb2839665f65d12d',
    title: 'Latent Fingerprint Quiz',
    image: 'https://res.cloudinary.com/drrzakkgo/image/upload/v1741458127/jelghvzr9ck5kvyp6ssm.jpg',
    questions: 30,
  },
  {
    id: '67a3a260437648ad80a64135',
    title: 'Chemistry MCQ Test',
    image: 'https://res.cloudinary.com/drrzakkgo/image/upload/v1738777046/bkrspizvz6vxrco1s3y6.jpg',
    questions: 30,
  },
  {
    id: '674c415d3622dad39112344e',
    title: 'FORENSIC ENTOMOLOGY',
    image: 'https://res.cloudinary.com/drrzakkgo/image/upload/v1733050646/ozvz7pkalmnfqzgn1plm.jpg',
    questions: 30,
  },
  {
    id: '6727e92a3622dad3911228ef',
    title: 'Crime Scene Photography and Videography',
    image: 'https://res.cloudinary.com/drrzakkgo/image/upload/v1730668832/ulenyvqnaszl6ljx1tr0.jpg',
    questions: 30,
  },
  {
    id: '647c36a10fc40b8b395f52c3',
    title: 'MOCK TEST SERIES: 06 [UG]',
    image: 'https://i.postimg.cc/SQ92Bpyq/mcq-5.jpg',
    questions: 100,
  },
  {
    id: '64782d1bc35ee4776eb6da91',
    title: 'Mock Test Series No. 06',
    image: 'https://i.postimg.cc/SQ92Bpyq/mcq-5.jpg',
    questions: 25,
  },
  {
    id: '640452e8f10cf9b05a8c3111',
    title: 'Mock Test Series: Test No. 5',
    image: 'https://i.postimg.cc/SQ92Bpyq/mcq-5.jpg',
    questions: 30,
  },
  {
    id: '63d54ad724d8317e4ff6a239',
    title: 'Mock Test Series: Test No. 4',
    image: 'https://i.postimg.cc/90MqzvCs/311706587-1344256976340665-5310274389110086189-n.jpg',
    questions: 30,
  },
  {
    id: '6330166929a31f5f8d320582',
    title: 'National Level Multidisciplinary Quiz',
    image: 'https://i.postimg.cc/wjDSPkDL/Whats-App-Image-2022-09-07-at-4-33-30-PM.jpg',
    questions: 50,
  },
  {
    id: '62e01c4641f25014845c7447',
    title: 'Mock Test Series: Test No. 3',
    image: 'https://i.postimg.cc/wB0nXW4j/Online-test-series-300x2881.png',
    questions: 20,
  },
  {
    id: '62b5e2dd6a7747a3b83c9d93',
    title: 'Mock Test Series: Test No. 1',
    image: 'https://i.postimg.cc/wB0nXW4j/Online-test-series-300x2881.png',
    questions: 15,
  },
  {
    id: '62b5b6e46a7747a3b83c9d92',
    title: 'Mock Test Series: Test No. 2',
    image: 'https://i.postimg.cc/wB0nXW4j/Online-test-series-300x2881.png',
    questions: 20,
  },
];

const MCQ = () => {
  return (
    <div className="container my-4">
      <div className="my-5 text-center">
        <img
          src="https://www.appliedforensicresearchsciences.in/static/media/mcqTopic.61bbaa708cbced447c39.png"
          alt="MCQ TEST TOPICs"
          className="img-fluid rounded shadow-sm"
        />
      </div>

      <div className="row row-cols-1 row-cols-md-3 g-5">
        {mcqTopics.map((topic) => (
          <div className="col" key={topic.id}>
            <Link to={`/McqTest/${topic.id}`} className="text-decoration-none text-dark">
              <div className="card  shadow-lg">
                <img src={topic.image} className="card-img-top" alt={topic.title} />
                <div className="card-body">
                  <h5 className="card-title fw-bold">{topic.title}</h5>
                </div>
                <div className="card-footer text-center">
                  <strong>No. of questions: {topic.questions}</strong>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MCQ;
