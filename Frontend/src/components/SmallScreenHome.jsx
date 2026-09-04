import React, { useState, useRef, useEffect, useMemo, useCallback, memo } from "react";
import smallScreen from "../assets_pure/Small_Screen_Background_2.mp4";
import { Package, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const SmallScreenHome = ({ user }) => {
  // #CCE2EF
  // #1958A5

  const logoRef = useRef(null);
  const panelRef = useRef(null);

  const loadingDiv = useRef(null);
  const loadingRef = useRef(null);
  const videoRef = useRef(null);

  const hasLoadedBefore = useMemo(() => {
    return Boolean(sessionStorage.getItem("hasLoadedHome"));
  }, []);

  const [loadingNum, setLoadingNum] = useState(() => (hasLoadedBefore ? 100 : 0));
  const [isLoaded, setIsLoaded] = useState(() => hasLoadedBefore);

  useEffect(() => {
    if (hasLoadedBefore) return;

    const interval = setInterval(() => {
      setLoadingNum((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 65);

    return () => clearInterval(interval);
  }, [hasLoadedBefore]);

  useEffect(() => {
    if (loadingNum >= 100) {
      setIsLoaded(true);
      sessionStorage.setItem("hasLoadedHome", "true");
    }
  }, [loadingNum]);

  useGSAP(() => {
    if (!loadingDiv.current) return;

    if (hasLoadedBefore) {
      gsap.set(loadingDiv.current, {
        width: "100vw",
        height: "100vh",
        overflowY: "scroll",
      });
      if (loadingRef.current) {
        gsap.set(loadingRef.current, { display: "none" });
      }
      if (videoRef.current) {
        gsap.set(videoRef.current, { position: "fixed" });
      }
      return;
    }

    if (!isLoaded) return;

    gsap.fromTo(
      loadingDiv.current,
      {
        width: "80%",
        height: "80%",
        overflowY: "hidden",
      },
      {
        width: "100vw",
        height: "100vh",
        overflowY: "scroll",
        duration: 0.6,
        ease: "expo.out",
      }
    );

    const tl = gsap.timeline();
    tl.to(loadingRef.current, {
      display: "none",
      duration: 0.2,
      ease: "power3.inOut",
    });
    tl.to(videoRef.current, {
      position: "fixed",
    });
  }, [isLoaded, hasLoadedBefore]);

  useGSAP(() => {
    if (hasLoadedBefore) return;

    const tl = gsap.timeline();

    tl.from(logoRef.current, {
      x: -100,
      opacity: 0,
      delay: 7,
      duration: 0.5,
    });
    tl.from(panelRef.current, {
      y: 100,
      opacity: 0,
      delay: 0.1,
      duration: 0.5,
    });
  }, [hasLoadedBefore]);

  return (
    <div className="relative h-screen w-full flex flex-col justify-center items-center overflow-x-hidden will-change-[clip-path]">
      <div ref={loadingDiv} className="h-[80vh] w-[80vw] relative overflow-y-hidden">
        <div ref={loadingRef} className="absolute bottom-4 right-10 h-auto w-auto z-10">
          <h2 className="text-2xl font-bold font-sans">{loadingNum}%</h2>
        </div>
        <video
          ref={videoRef}
          autoPlay
          muted
          src={smallScreen}
          alt={smallScreen}
          className="absolute w-full h-full inset-0 object-cover top-0 left-0"
        />
        <div className="relative min-h-screen w-full flex flex-col items-center">
          <nav className="relative w-full flex justify-between items-center px-4 py-2 mb-[48vh] font-bold">
            <div ref={logoRef} className="relative leading-1.5 cursor-default text-[#08448d] flex flex-col">
              <h1 className="relative text-4xl md:text-7xl -mb-2 md:-mb-1.5 font-bold tracking-wider uppercase inline">
                Pure
                <span className="absolute text-xl md:text-2xl font-bold -top-1 -ml-0.5 md:top-2 left md:-right-5">
                  &copy;
                </span>
              </h1>
              <h4 className="text-sm md:text-2xl leading-3.5 mt-1.5">
                Packaged Drinking <br /> Water
              </h4>
            </div>
          </nav>

          <div ref={panelRef} className="w-[94vw] bg-[#CCE2EF]/60 backdrop-blur-md shadow-lg min-h-40 rounded-2xl">
            <div className="mt-5 ml-8 flex flex-col">
              <h2 className="uppercase text-4xl font-bold font-serif text-[#08396e]">purity.</h2>
              <h2 className="uppercase text-4xl font-bold font-serif text-[#08396e]">defined.</h2>
            </div>
            <h5 className="ml-4 mt-2 leading-5 font-light">
              Quench your thirst instantly <br />
              Click the button below to place your now
            </h5>
            <Link
              to="/order-now"
              className="font-semibold text-[0.9rem] mt-7 ml-4 bg-[#083267] text-white hover:scale-105 active:scale-95 py-2 px-5 rounded-2xl flex gap-2 items-center w-fit"
            >
              Order Now
              <Package className="h-4 w-4" />
            </Link>
            {user?.role === "admin" && (
              <Link
                to="/admin"
                className="font-semibold text-[0.9rem] mt-2 ml-4 bg-[#083267] text-white hover:scale-105 active:scale-95 py-2 px-5 rounded-2xl flex gap-2 items-center w-fit"
              >
                Admin Panel
                <Shield className="h-4 w-4" />
              </Link>
            )}
            <Link
              to="/about-us"
              className="text-sm font-semibold mt-2 ml-4 mb-5 border-2 text-[#13427b] border-[#124481] hover:scale-105 active:scale-95 py-2 px-3 rounded-2xl cursor-pointer inline-block w-fit"
            >
              About Us
            </Link>
            <div className="flex mx-2 mb-1 p-2 items-center justify-around gap-3 shrink-0 flex-wrap">
              <h4 className="text-center text-[#083267] text-2xl leading-4 font-semibold">
                500+<br />
                <span className="text-sm font-normal">Happy Customers</span>
              </h4>
              <h4 className="text-center text-[#083267] text-2xl leading-4 font-semibold">
                100%<br />
                <span className="text-sm font-normal">Pure & Safe</span>
              </h4>
              <h4 className="text-center text-[#083267] text-2xl leading-4 font-semibold">
                Fast<br />
                <span className="text-sm font-normal">Delivery</span>
              </h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(SmallScreenHome);