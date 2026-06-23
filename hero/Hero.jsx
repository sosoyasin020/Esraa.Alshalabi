import heroImg from "../../assets/images/hero (2).png";
import "./Hero.css";
import { TypeAnimation } from "react-type-animation";

function Hero() {
  return (
    <div className="hero " id='hero'>
      <div className="container d-flex flex-column-reverse gap-5 align-items-center flex-md-row  pb-4">
        <div className="hero-info d-flex flex-column col-12 col-md-6 text-center text-md-start ">
          <h1>
        مرحباً، أنا{" "}
        <span className="name">
          <TypeAnimation
            sequence={["إسراء الشلبي"]}
            speed={50}
            cursor={false}
            repeat={0}
          />
        </span>
      </h1>

      <h2>
        <TypeAnimation
          sequence={[
            1000,
            "مطورة Graphic Design & Full Stuck",
          ]}
          speed={40}
          repeat={0}
        />
      </h2>
          <p>
            مطورة Full Stack ومصممة جرافيك، أمتلك شغفًا بتحويل الأفكار إلى حلول رقمية متكاملة تجمع بين الأداء المتميز والتصميم الإبداعي. أعمل على تطوير تطبيقات الويب باستخدام أحدث التقنيات مع التركيز على تجربة المستخدم، كما أقدم تصاميم بصرية احترافية تعكس هوية المشاريع وتحقق أهدافها بكفاءة.
          </p>
          <div className="d-flex gap-3 justify-content-center justify-content-md-start">
            <button className="btn-pre">
              <i class="fa-regular fa-eye px-1"></i>
              مشاهدة أعمالي
            </button>
            <button className="btn-pr">
              <i class="fa-solid fa-paper-plane px-1"></i>
              تواصل معي
            </button>
          </div>
        </div>

        <div className="hero-img d-flex flex-column col-12 col-md-6  ">
          <img src={heroImg} alt="" width="100%" />
        </div>
      </div>
    </div>
  );
}

export default Hero;
