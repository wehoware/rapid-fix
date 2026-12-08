"use client";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectFade, Autoplay } from "swiper/modules";

// Slide copy is written to match what each photo actually shows:
// 1) fleet-welding — heavy-duty truck bay, welder at work, semis on lifts
// 2) auto-care-bay — bright modern car service centre, cars on lifts
const slides = [
  {
    image: "/assets/img/hero/fleet-welding.jpg",
    imageAlt: "RapidFix technician welding in the heavy-duty truck service bay",
    badge: "Fleet, Diesel & Welding Specialists",
    titleTag: "h1",
    title: "Keeping Your Fleet on the Road.",
    text: "Heavy-duty truck repair, in-house welding and fabrication, and diesel service under one roof. Fast turnaround that keeps your vehicles earning.",
    cta: { label: "Fleet Services", href: "/services" },
  },
  {
    image: "/assets/img/hero/auto-care-bay.jpg",
    imageAlt: "Modern RapidFix service centre with cars on lifts",
    badge: "Complete Auto Care Experts",
    titleTag: "h2",
    title: "Drive In. Drive Out Confident.",
    text: "Diagnostics, engine work, brakes, tires and everything in between — for every make and model. Book a visit and we'll get it sorted.",
    cta: { label: "Book a Service", href: "/contact" },
  },
];

const HeroThree = () => {
  return (
    <div className="hero-wrapper hero-3">
      <div className="hero-3-slider global-carousel">
        <Swiper
          loop={true}
          modules={[Navigation, EffectFade, Autoplay]}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          effect="fade"
          navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }}
        >
          {slides.map((s) => {
            const TitleTag = s.titleTag;
            return (
              <SwiperSlide key={s.image}>
                <div
                  className="hero-slide"
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    width: "100%",
                    height: "100vh",
                    maxHeight: "800px",
                  }}
                >
                  <Image
                    src={s.image}
                    width={1024}
                    height={682}
                    alt={s.imageAlt}
                    priority
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center",
                      zIndex: 0,
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(to right, rgba(23,23,23,0.85), rgba(23,23,23,0) 70%)",
                      zIndex: 1,
                    }}
                  />
                  <div className="container" style={{ position: "relative", zIndex: 2 }}>
                    <div className="row">
                      <div className="col-xxl-6 col-xl-5 col-lg-6">
                        <div className="hero-style3">
                          <div
                            className="hero-subtitle text-white"
                            data-ani="slideinup"
                            data-ani-delay="0s"
                          >
                            <span>
                              <Image src="/assets/img/hero/hero_shape_3.png" width={200} height={60} alt="RapidFix" />
                              {s.badge}
                            </span>{" "}
                          </div>
                          <TitleTag
                            className="hero-title text-white"
                            data-ani="slideinup"
                            data-ani-delay="0.1s"
                          >
                            {s.title}
                          </TitleTag>
                          <p
                            className="hero-text text-white"
                            data-ani="slideinup"
                            data-ani-delay="0.2s"
                          >
                            {s.text}
                          </p>
                          <div
                            className="btn-group"
                            data-ani="slideinup"
                            data-ani-delay="0.3s"
                          >
                            <Link href={s.cta.href} className="btn">
                              {s.cta.label}
                            </Link>
                            <div className="call-media-wrap">
                              <div className="icon">
                                <Image src="/assets/img/icon/phone-1.svg" width={25} height={25} alt="RapidFix" />
                              </div>
                              <div className="media-body">
                                <h6 className="title text-white">
                                  Call us now:
                                </h6>
                                <h4 className="link">
                                  <a className="text-white" href="tel:+14378364848">
                                    (437) 836-4848
                                  </a>
                                </h4>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </div>
  );
};

export default HeroThree;
