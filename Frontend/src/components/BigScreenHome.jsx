import largeScreen from "../assets_pure/Large_Screen_Background_2.mp4";
import { FilePenLine, Package, Shield } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, useState, useEffect, useMemo, useCallback, memo } from "react";
import { Link, useNavigate } from "react-router-dom";

const BigScreenHome = ({ user }) => {
  // #1A3048
  const logoRef = useRef(null);
  const manageOrdersRef = useRef(null);
  const glassRef = useRef(null);
  const heroRef = useRef(null);
  const heroRef2 = useRef(null);
  const heroRef3 = useRef(null);
  const heroRef4 = useRef(null);
  const orderNowRef = useRef(null);
  
  const loadingDiv = useRef(null);
  const loadingRef = useRef(null);

  const hasLoadedBefore = useMemo(() => {
    return Boolean(sessionStorage.getItem("hasLoadedHome"));
  }, []);

  const [loadingNum, setLoadingNum] = useState(() => (hasLoadedBefore ? 100 : 0));
  const [isLoaded, setIsLoaded] = useState(() => hasLoadedBefore);

  const navigate = useNavigate();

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
    }, 80);

    return () => clearInterval(interval);
  }, [hasLoadedBefore]);

  const handleHover = useCallback((element) => {
    if (!element) return;
    element.onmouseenter = () => {
      gsap.to(element, {
        scale: 1.1,
        duration: 0.2,
        ease: "power3.out",
      });
      gsap.to(element, {
        scale: 1,
        delay: 0.5,
        duration: 0.2,
        ease: "power3.out",
      });
    };
    element.onmouseleave = () => {
      gsap.to(element, {
        scale: 1,
        duration: 0.2,
        ease: "power3.out",
      });
    };
  }, []);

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
    gsap.to(loadingRef.current, {
      display: "none",
      duration: 0.2,
      ease: "power3.inOut",
    });
  }, [isLoaded, hasLoadedBefore]);

  useGSAP(() => {
    if (hasLoadedBefore) return;

    const tl = gsap.timeline();

    tl.from(logoRef.current, {
      x: -30,
      y: 5,
      duration: 0.5,
      ease: "power2.out",
      opacity: 0,
      delay: 6.5,
    });

    tl.from(manageOrdersRef.current, {
      x: -30,
      y: 5,
      duration: 0.2,
      ease: "power2.out",
      opacity: 0,
    });

    tl.from(glassRef.current, {
      x: -30,
      y: 5,
      duration: 0.2,
      ease: "power2.out",
      opacity: 0,
    });

    tl.from(heroRef.current, {
      x: -30,
      y: 5,
      duration: 0.2,
      ease: "power2.out",
      opacity: 0,
    });

    tl.from(heroRef2.current, {
      x: -30,
      y: 5,
      duration: 0.2,
      ease: "power2.out",
      opacity: 0,
    });

    tl.from(heroRef3.current, {
      x: -30,
      y: 5,
      duration: 0.2,
      ease: "power2.out",
      opacity: 0,
    });

    tl.from(orderNowRef.current, {
      x: -30,
      y: 5,
      duration: 0.2,
      ease: "power2.out",
      opacity: 0,
    });

    tl.from(heroRef4.current, {
      x: -30,
      y: 5,
      duration: 0.2,
      ease: "power2.out",
      opacity: 0,
    });
  }, [hasLoadedBefore]);

  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center relative overflow-x-hidden">
      <div ref={loadingDiv} className="h-[80vh] w-[80vw] relative overflow-y-hidden">
        <div ref={loadingRef} className="absolute bottom-5 right-15 h-auto w-auto z-10">
          <h2 className="text-3xl font-bold font-sans">{loadingNum}%</h2>
        </div>
        <video
          src={largeScreen}
          alt={largeScreen}
          muted
          autoPlay
          className="h-full w-full object-cover inset-0 absolute top-0 left-0"
        />
        <nav className="relative z-1 font-bold text-[#1A3048] py-4 px-12 flex items-center justify-between">
          <div ref={logoRef} className="leading-1.5 cursor-default">
            <h1 className="relative text-4xl font-bold tracking-wider uppercase inline">
              Pure
              <span className="text-lg font-semibold absolute -top-0.5 -right-4">
                &copy;
              </span>
            </h1>{" "}
            <br />
            <h4>Packaged Drinking Water</h4>
          </div>
          <button
            ref={manageOrdersRef}
            onClick={() => navigate("/about-us")}
            onMouseEnter={() => handleHover(manageOrdersRef.current)}
            onMouseLeave={() => handleHover(manageOrdersRef.current)}
            className="text-white bg-[#0c1a2a] text-shadow-md text-[1rem] rounded-full flex items-center gap-3 font-semibold px-3 py-1 cursor-pointer hover:bg-[#021429] hover:border-0 hover:scale-105 active:scale-90"
          >
            <h3>About Us</h3>
            <FilePenLine className="h-5 w-5 font-bold" />
          </button>
        </nav>

        <div ref={glassRef} className="absolute top-1/2 left-1/4 -translate-1/2 flex flex-col gap-3 items-start py-3 px-7 rounded-xl bg-blue-800/20 backdrop-blur-sm">
          <h4
            ref={heroRef}
            className="font-semibold font-mono text-lg text-[#1A3048] tracking-wide"
          >
            Unmatched Purity in Every Single Drop
          </h4>
          <div ref={heroRef2} className="font-bold leading-0 text-[#021427]">
            <h1 className="text-6xl uppercase">Pure</h1>
            <br />
            <h3 className="text-xl capitalize">Packaged drinking water</h3>
          </div>
          <h5
            ref={heroRef3}
            className="text-[#091b2f] font-medium leading-snug mb-4"
          >
            Quench your thirst instantly <br />
            Click the button below to place your now
          </h5>
          <Link to="/order-now"
            ref={orderNowRef}
            onMouseEnter={() => handleHover(orderNowRef.current)}
            onMouseLeave={() => handleHover(orderNowRef.current)}
            className="font-semibold bg-[#021429] text-white py-1 px-3 rounded flex gap-2 items-center"
          >
            Order Now
            <Package className="h-5 w-5" />
          </Link>
          {user?.role === "admin" && (
            <Link
              to="/admin"
              className="font-semibold bg-[#083267] hover:bg-[#021429] text-white py-1 px-3 rounded flex gap-2 items-center transition-all"
            >
              Admin Panel
              <Shield className="h-5 w-5" />
            </Link>
          )}
          <div ref={heroRef4} className='flex mx-2 w-full mt-2 p-2 items-center justify-around shrink-0 flex-wrap'>
            <h4 className='text-center text-[#083267] text-2xl leading-4 font-semibold'>500+<br /><span className='text-sm font-normal'>Happy Customers</span></h4>
            <h4 className='text-center text-[#083267] text-2xl leading-4 font-semibold'>100%<br /><span className='text-sm font-normal'>Pure & Safe</span></h4>
            <h4 className='text-center text-[#083267] text-2xl leading-4 font-semibold'>Fast<br /><span className='text-sm font-normal'>Delivery</span></h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(BigScreenHome);
