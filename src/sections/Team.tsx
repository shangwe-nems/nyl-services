import type { RefObject } from "react";
import { BsFacebook, BsTwitter } from "react-icons/bs";
import { TEAM } from "../data/site";

interface TeamProps {
  domRef: RefObject<HTMLDivElement>;
}

function Team({ domRef }: TeamProps) {
  return (
    <section className="team" ref={domRef}>
      <div className="inner-container">
        <div className="team-title">
          <span>L'équipe des experts</span>
          <h4>Rencontrer notre équipe</h4>
        </div>
        <div className="team-container">
          {TEAM.map((member) => (
            <div className="team-item" key={member.name}>
              <img src={member.image} alt="" />
              <div className="team-social-media">
                <a href="http://" target="_blank" rel="noopener noreferrer">
                  <BsTwitter size={24} color="#ffffff" />
                </a>
                <a href="http://" target="_blank" rel="noopener noreferrer">
                  <BsFacebook size={24} color="#ffffff" />
                </a>
              </div>
              <div className="team-identifier">
                <h6>{member.name}</h6>
                <p>{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;
