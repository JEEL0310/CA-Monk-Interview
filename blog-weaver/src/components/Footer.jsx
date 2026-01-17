import { GraduationCap } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border/40 bg-slate-950 text-slate-50 mt-auto">
      <div className="container mx-auto px-4 lg:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 shadow-lg transition-all group-hover:shadow-xl group-hover:scale-105">
                <span className="text-sm font-bold text-slate-950"><GraduationCap /></span>
              </div>
              <span className="text-xl font-bold tracking-tight">CA MONK</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Empowering the next generation of financial leaders with tools, community, and knowledge.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-slate-50 text-sm uppercase tracking-wider">Resources</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-slate-50 transition-colors inline-block duration-200">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-slate-50 transition-colors inline-block duration-200">
                  Webinars
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-slate-50 transition-colors inline-block duration-200">
                  Case Studies
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-slate-50 text-sm uppercase tracking-wider">Platform</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-slate-50 transition-colors inline-block duration-200">
                  Job Board
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-slate-50 transition-colors inline-block duration-200">
                  Practice Tests
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-slate-50 transition-colors inline-block duration-200">
                  Mentorship
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-slate-50 text-sm uppercase tracking-wider">Connect</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-slate-50 transition-colors inline-block duration-200">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-slate-50 transition-colors inline-block duration-200">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-slate-50 transition-colors inline-block duration-200">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-400">
            © 2024 CA Monk. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-sm text-slate-400 hover:text-slate-50 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-slate-400 hover:text-slate-50 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
