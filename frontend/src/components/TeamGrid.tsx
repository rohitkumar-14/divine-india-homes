import type { TeamMemberItem } from "@/lib/types";
import DriveImage from "./DriveImage";

interface TeamGridProps {
  members: TeamMemberItem[];
  subtitle?: string;
  heading?: string;
  description?: string;
}

export default function TeamGrid({
  members,
  subtitle = "Our Team",
  heading = "Meet the Experts Behind Our Work",
  description = "Our team of passionate professionals delivers exceptional results. With diverse expertise and a shared vision, we bring innovative ideas to life and exceed expectations.",
}: TeamGridProps) {
  return (
    <section>
      <div className="container">
        <div className="row mb-3 g-4 gx-5 align-items-center justify-content-between">
          <div className="col-lg-4 wow fadeIn" data-wow-delay=".2s">
            <div className="subtitle">{subtitle}</div>
            <h2 className="wow fadeInRight">{heading}</h2>
          </div>
          <div className="col-lg-4">
            <p>{description}</p>
          </div>
          <div className="col-lg-4">
            <div className="relative">
              <div className="de-custom-nav d-flex flex-end" data-target="#team-carousel">
                <div className="d-prev circle" />
                <div className="d-next circle" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row g-4">
          <div className="col-lg-12">
            <div
              id="team-carousel"
              className="owl-2-cols owl-carousel owl-theme wow fadeIn"
              data-wow-delay=".2s"
            >
              {members.map((member) => (
                <div key={member._id} className="item">
                  <div className="bg-light rounded-1 overflow-hidden">
                    <div className="row g-0 align-items-center">
                      <div className="col-sm-6">
                        <DriveImage
                          src={member.imageUrl}
                          alt={member.name}
                          width={700}
                          className="w-100"
                        />
                      </div>
                      <div className="col-sm-6">
                        <div className="p-3 text-center">
                          <h3 className="mb-0">{member.name}</h3>
                          <p className="mb-2">{member.role}</p>
                          {member.experience && (
                            <p className="fs-14 op-75 mb-2">{member.experience}</p>
                          )}
                          {member.bio && <p className="fs-14 mb-0 px-2">{member.bio}</p>}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
