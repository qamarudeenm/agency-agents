export default function AboutScreen() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="card">
        <h1 className="font-heading text-3xl font-bold text-neutral-900 mb-6">
          About GCDP
        </h1>

        <div className="prose prose-neutral max-w-none">
          <p className="text-lg text-neutral-700 mb-6">
            The <strong>Global Curriculum Design Platform (GCDP)</strong> is a comprehensive 
            compendium designed to provide cross-accessibility to curricula from various 
            educational and professional bodies worldwide.
          </p>

          <h2 className="font-heading text-2xl font-bold text-neutral-900 mt-8 mb-4">
            Our Mission
          </h2>
          <p className="text-neutral-700 mb-4">
            To create a centralized platform where researchers, scholars, educators, and 
            policymakers can access, review, and contribute to curricula from diverse 
            educational systems and professional bodies.
          </p>

          <h2 className="font-heading text-2xl font-bold text-neutral-900 mt-8 mb-4">
            Stakeholder Mapping (Nigeria Focus)
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6 my-6">
            <div className="bg-neutral-50 p-4 rounded-lg">
              <h3 className="font-semibold text-neutral-900 mb-2">National Curriculum Bodies</h3>
              <ul className="text-sm text-neutral-700 space-y-1">
                <li>• NERDC - Nigerian Educational Research and Development Council</li>
                <li>• FME - Federal Ministry of Education</li>
              </ul>
            </div>

            <div className="bg-neutral-50 p-4 rounded-lg">
              <h3 className="font-semibold text-neutral-900 mb-2">Higher Education Bodies</h3>
              <ul className="text-sm text-neutral-700 space-y-1">
                <li>• NUC - National Universities Commission</li>
                <li>• NCCE - National Commission for Colleges of Education</li>
                <li>• NBTE - National Board for Technical Education</li>
                <li>• NABTEB - National Business and Technical Examinations Board</li>
              </ul>
            </div>

            <div className="bg-neutral-50 p-4 rounded-lg">
              <h3 className="font-semibold text-neutral-900 mb-2">Faith-Based Bodies</h3>
              <ul className="text-sm text-neutral-700 space-y-1">
                <li>• NBAIS - National Board for Arabic and Islamic Studies</li>
              </ul>
            </div>

            <div className="bg-neutral-50 p-4 rounded-lg">
              <h3 className="font-semibold text-neutral-900 mb-2">Quality Assurance</h3>
              <ul className="text-sm text-neutral-700 space-y-1">
                <li>• TRCN - Teachers Registration Council of Nigeria</li>
                <li>• PSIN - Public Service Institute of Nigeria</li>
                <li>• ASCON - Administrative Staff College of Nigeria</li>
              </ul>
            </div>
          </div>

          <h2 className="font-heading text-2xl font-bold text-neutral-900 mt-8 mb-4">
            Platform Features
          </h2>
          <ul className="space-y-2 text-neutral-700 mb-6">
            <li className="flex items-start gap-2">
              <svg className="w-5 h-5 text-accent-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Browse curricula by category and level
            </li>
            <li className="flex items-start gap-2">
              <svg className="w-5 h-5 text-accent-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Comment and ask questions (admin approved)
            </li>
            <li className="flex items-start gap-2">
              <svg className="w-5 h-5 text-accent-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Threaded discussions on curriculum content
            </li>
            <li className="flex items-start gap-2">
              <svg className="w-5 h-5 text-accent-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Role-based access control for different user types
            </li>
            <li className="flex items-start gap-2">
              <svg className="w-5 h-5 text-accent-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Installable as PWA on mobile devices
            </li>
          </ul>

          <h2 className="font-heading text-2xl font-bold text-neutral-900 mt-8 mb-4">
            Initiator
          </h2>
          <div className="bg-primary-50 border border-primary-200 rounded-lg p-6">
            <p className="font-semibold text-neutral-900">Ibrahim Ishaq, PhD & M.Ed.</p>
            <p className="text-sm text-neutral-600 mt-1">
              Curriculum Development Specialist<br />
              B.A.(Ed) (Arabic)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
