
import pro1 from "../assets/images/projects/snap.png";
import pro2 from "../assets/images/projects/rawasi.png";
import pro3 from "../assets/images/projects/overview.png";
import pro4 from "../assets/images/projects/Screenshot (236).png";
import pro6 from "../assets/images/projects/Screenshot (88).png";

const projects = [
  {
    id: "rawasi",
    title: {
      en: "Rawasi Company",
      ar: "موقع شركة رواسي",
    },
    description: {
      en: "A professional company portfolio website designed to present the brand, highlight its services, and deliver a clear and engaging browsing experience through a modern responsive interface.",
      ar: "موقع تعريفي احترافي لشركة رواسي، يهدف إلى إبراز هوية الشركة وخدماتها بطريقة منظمة وجذابة، مع واجهة عصرية متجاوبة وتجربة تصفح سهلة.",
    },
    category: "web",
    image: "",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    liveUrl: "",
    githubUrl: "https://github.com/Shahd-Al-Esami/Rawasi-Prortfilio",
    code: `function RawasiWebsite() {
  return (
    <main>
      <HeroSection />
      <AboutCompany />
      <Services />
      <Projects />
      <ContactSection />
    </main>
  );
}

export default RawasiWebsite;`,
  },

  {
    id: "hr-system",
    title: {
      en: "HR Management System",
      ar: "نظام إدارة الموارد البشرية",
    },
    description: {
      en: "A human resources management system developed as part of backend training. The project focuses on organizing employee-related operations and managing HR data through a structured backend architecture.",
      ar: "نظام لإدارة الموارد البشرية تم تطويره خلال تدريب Backend Advanced، يركز على تنظيم عمليات الموظفين وإدارة بيانات الموارد البشرية من خلال بنية خلفية منظمة.",
    },
    category: "dashboard",
    image: "",
    technologies: ["PHP", "Laravel", "MySQL", "Redis"],
    liveUrl: "",
    githubUrl: "https://github.com/Shahd-Al-Esami/HR-Flow",
    code: `class EmployeeController extends Controller
{
    public function index()
    {
        $employees = Employee::query()
            ->latest()
            ->paginate(10);

        return response()->json([
            "success" => true,
            "data" => $employees
        ]);
    }

    public function show(Employee $employee)
    {
        return response()->json($employee);
    }
}`,
  },

  {
    id: "snapshop",
    title: {
      en: "SnapShop",
      ar: "سناب شوب",
    },
    description: {
      en: "A modern shopping web experience built with React. It focuses on presenting products in a clean layout, making navigation intuitive, and providing a responsive interface across different screen sizes.",
      ar: "تجربة تسوق إلكترونية عصرية مبنية باستخدام React، تعرض المنتجات بتصميم منظم، وتوفر تنقلاً سهلاً وواجهة متجاوبة مع مختلف أحجام الشاشات.",
    },
    category: "ecommerce",
    image: "",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    liveUrl: "",
    githubUrl: "https://github.com/Shahd-Al-Esami/SnapShop",
    code: `function SnapShop() {
  return (
    <main>
      <Header />
      <ProductList />
      <ProductGrid>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </ProductGrid>
      <ShoppingCart />
    </main>
  );
}`,
  },

  {
    id: "saudi-investment-bank",
    title: {
      en: "The Saudi Investment Bank",
      ar: "البنك السعودي للاستثمار",
    },
    description: {
      en: "A corporate banking website interface featuring a polished visual identity, full-width imagery, clear navigation, and interactive visual elements to create a professional digital experience.",
      ar: "واجهة موقع مصرفي مؤسسي للبنك السعودي للاستثمار، تتميز بهوية بصرية واضحة وصور واسعة وقوائم تنقل وعناصر تفاعلية لتقديم تجربة رقمية احترافية.",
    },
    category: "web",
    image: "",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    liveUrl: "",
    githubUrl: "https://github.com/Shahd-Al-Esami/The-Saudi-Investment-Bank",
    code: `function InvestmentBank() {
  return (
    <main>
      <Navbar />
      <HeroSlider />
      <Overview />
      <BankingServices />
      <NewsSection />
      <Footer />
    </main>
  );
}`,
  },

  {
    id: "alhallaj-landing",
    title: {
      en: "AlHallaj Landing Page",
      ar: "صفحة هبوط الحلاج",
    },
    description: {
      en: "A responsive landing page created to introduce the brand and present its content through a focused layout, clear sections, and an engaging visual presentation.",
      ar: "صفحة هبوط متجاوبة للتعريف بالعلامة التجارية وعرض محتواها من خلال أقسام واضحة وتصميم بصري جذاب وتجربة استخدام سلسة.",
    },
    category: "web",
    image: "",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    liveUrl: "https://alhhallaj-landingpage.xxxszcbn.workers.dev/",
    githubUrl: "https://github.com/Shahd-Al-Esami/AlHallaj-LandingPage",
    code: `function AlHallajLandingPage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <Features />
      <CallToAction />
      <Footer />
    </main>
  );
}`,
  },
];

export default projects;
