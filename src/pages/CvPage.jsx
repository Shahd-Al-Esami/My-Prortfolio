
import logo from "../assets/logo.svg"
function CvPage() {
  return (
    <main className="min-h-screen bg-beige p-8">
      <h1 className="font-display text-5xl text-burgundy-950">
        My Resume
      </h1>
<img src={logo} alt="Shahd AL Esami" className="h-10" />
      <p className="mt-4 font-body text-charcoal">
        My professional experience and qualifications.
      </p>
    </main>
  );
}

export default CvPage;
