import React from 'react';

export default function App() {
  return (
    <div className="antialiased">}
      {/* NAVIGATION */}
      <nav role="navigation" aria-label="Main navigation" className={`fixed z-10 top-6 w-full transition-all duration-500 ease-in-out ${(state.className)}`} style={{ height: 'calc(var(--vw-0_75) + var(--vw-0_75) + calc((--height-9)))' }}>
        <div className="w-content-width mx-auto flex items-center justify-between card rounded-theme px-6 md:pr-3" style={{ height: 'calc(var(--vw-0_75) + var(--height-9))' }}>
          <h2 className="text-xl font-medium text-foreground">Webild</h2>
        </div>
      </nav>

      {/* SECTION-1 */}
      <section aria-label="About section" className="w-full py-30">
        <div className="w-content-width mx-auto flex flex-col gap-8">
          <div className="md:gap-1 items-center text-center flex flex-col gap-3">
            <div className="highlight-text text-center text-5xl font-medium" aria-label="About Us">
              <div className="highlight-line" aria-hidden="true" style={{ position: 'relative', display: 'block', textAlign: 'center' }}>
                <div className="highlight-word" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', whiteSpace: 'nowrap' }}>
                  <div className="highlight-char" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', opacity: 0.25 }}>A</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION-2 */}
      <section className="w-full py-30" aria-label="Feature section">
        <div 
          className="w-content-width mx-auto flex flex-col gap-6 items-center text-center gap-3 md:gap-1 highlight-text text-5xl font-medium text-lg leading-[1.2] md:max-w-6/10 grid grid-cols-1 md:grid-cols-2 card gap-4 p-4 rounded-theme-capped h-full select-none"  
          aria-labelledby="ourFeaturesLabel ourCapabilitiesLabel">
          {/* Your JSX content */}  
        </div>
      </section>

      {/* SECTION-3 */}
      <div>
        <h1 >Hello World</h1>
      </div>

      {/* SECTION-4 */}
      <section aria-label="Contact section" className="w-full py-30">
        <div className="w-content-width mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:auto-rows-fr">
            <div className="card rounded-theme p-6 py-15 md:py-6 flex items-center justify-center">
              <div className="flex flex-col gap-4 items-center text-center w-full">
                <div className="w-full flex flex-col gap-1 items-center">
                  <div className="px-3 py-1 text-sm rounded-theme card text-foreground inline-flex items-center gap-2 w-fit">
                    Contact
                  </div>
                  <div className="highlight-text text-4xl md:text-5xl font-medium leading-[1.175] text-balance w-full md:w-8/10" aria-label="Get in Touch">
                    <div className="highlight-line" aria-hidden="true" style={{ position: 'relative', display: 'block', textAlign: 'center' }}>
                      <div className="highlight-word" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', whiteSpace: 'nowrap' }}>
                        <div className="highlight-char" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', opacity: 0.25 }}>G</div>
                        <div className="highlight-char" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', opacity: 0.25 }}>e</div>
                        <div className="highlight-char" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', opacity: 0.25 }}>t</div>
                      </div>
                      <div className="highlight-word" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', whiteSpace: 'nowrap' }}>
                        <div className="highlight-char" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', opacity: 0.25 }}>i</div>
                        <div className="highlight-char" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', opacity: 0.25 }}>n</div>
                      </div>
                      <div className="highlight-word" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', whiteSpace: 'nowrap' }}>
                        <div className="highlight-char" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', opacity: 0.25 }}>T</div>
                        <div className="highlight-char" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', opacity: 0.25 }}>o</div>
                        <div className="highlight-char" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', opacity: 0.25 }}>u</div>
                        <div className="highlight-char" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', opacity: 0.25 }}>c</div>
                        <div className="highlight-char" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', opacity: 0.25 }}>h</div>
                      </div>
                    </div>
                  </div>
                  <div className="highlight-text text-base leading-[1.15] mb-1 text-balance w-full md:w-8/10" aria-label="We’re here to help you with any inquiries or support you need.">
                    <div className="highlight-line" aria-hidden="true" style={{ position: 'relative', display: 'block', textAlign: 'center' }}>
                      <div className="highlight-word" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', whiteSpace: 'nowrap', opacity: 0.25 }}>We’re</div>
                      <div className="highlight-word" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', whiteSpace: 'nowrap', opacity: 0.25 }}>here</div>
                      <div className="highlight-word" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', whiteSpace: 'nowrap', opacity: 0.25 }}>to</div>
                      <div className="highlight-word" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', whiteSpace: 'nowrap', opacity: 0.25 }}>help</div>
                      <div className="highlight-word" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', whiteSpace: 'nowrap', opacity: 0.25 }}>you</div>
                      <div className="highlight-word" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', whiteSpace: 'nowrap', opacity: 0.25 }}>with</div>
                      <div className="highlight-word" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', whiteSpace: 'nowrap', opacity: 0.25 }}>any</div>
                      <div className="highlight-word" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', whiteSpace: 'nowrap', opacity: 0.25 }}>inquiries</div>
                      <div className="highlight-word" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', whiteSpace: 'nowrap', opacity: 0.25 }}>or</div>
                      <div className="highlight-word" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', whiteSpace: 'nowrap', opacity: 0.25 }}>support</div>
                      <div className="highlight-word" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', whiteSpace: 'nowrap', opacity: 0.25 }}>you</div>
                      <div className="highlight-word" aria-hidden="true" style={{ position: 'relative', display: 'inline-block', whiteSpace: 'nowrap', opacity: 0.25 }}>need.</div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-1 w-full md:w-8/10 2xl:w-7/10">
                  <form className="flex flex-row gap-1 w-full card rounded-theme p-1">
                    <input type="email" placeholder="Enter your email" required className="flex-1 px-4 text-base text-foreground placeholder:text-foreground/75 focus:outline-none focus:border-none" aria-label="Email address" />
                    <button type="button" aria-label="Sign Up" className="relative cursor-pointer h-9 primary-button rounded-theme px-6 text-background disabled:cursor-not-allowed disabled:opacity-50">
                      <span className="text-sm">Sign Up</span>
                    </button>
                  </form>
                  <p className="text-xs text-foreground/75">By clicking Sign Up you're confirming that you agree with our Terms and Conditions.</p>'
                </div>
              </div>
            </div>
            <div className="overflow-hidden rounded-theme card h-130">
              <img alt="" aria-hidden="true" loading="lazy" width="1920" height="1080" decoding="async" data-nimg="1" className="rounded-theme w-full h-full object-cover" style={{ color: 'transparent' }} src="https://images.pexels.com/photos/34332317/pexels-photo-34332317.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940" />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full flex justify-center relative overflow-hidden primary-button text-background rounded-t-theme-capped pt-0 pb-15" role="contentinfo" aria-label="Site footer">
        <div className="w-content-width mx-auto flex flex-col relative z-10 gap-0 mb-10 md:flex-row gap-8 md:gap-[var(--width-10)] md:justify-between items-start gap-4 items-center gap-2 text-base">
          <svg viewBox="0 0 61.43923568725586 24.219242095947266" className="w-full" style={{ aspectRatio: '2.53679 / 1' }} preserveAspectRatio="none" role="img" aria-label="Webild logo">
            <text x="0" y="0" className="font-bold fill-current" style={{ fontSize: '20px', letterSpacing: '-0.02em', dominantBaseline: 'text-before-edge' }}> Webild </text>
          </svg>
        </div>
      </footer>
    </div>
  );
}