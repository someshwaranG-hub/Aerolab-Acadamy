import React from 'react'
import { Github, Mail, Linkedin, Twitter } from 'lucide-react'

function Footer() {
  return (
    <footer className="glass-effect border-t border-aerospace-700 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold gradient-text mb-4">AeroLab Academy</h3>
            <p className="text-aerospace-400 text-sm">Interactive aeronautical learning platform for aspiring aerospace engineers.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-aerospace-300">Quick Links</h4>
            <ul className="space-y-2 text-aerospace-400 text-sm">
              <li><a href="/lessons" className="hover:text-drone-400 transition">Lessons</a></li>
              <li><a href="/quizzes" className="hover:text-drone-400 transition">Quizzes</a></li>
              <li><a href="/simulators" className="hover:text-drone-400 transition">Simulators</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-aerospace-300">Resources</h4>
            <ul className="space-y-2 text-aerospace-400 text-sm">
              <li><a href="/downloads" className="hover:text-drone-400 transition">Downloads</a></li>
              <li><a href="/cad-center" className="hover:text-drone-400 transition">CAD Center</a></li>
              <li><a href="/certificates" className="hover:text-drone-400 transition">Certificates</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-aerospace-300">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="text-aerospace-400 hover:text-drone-400 transition"><Twitter size={20} /></a>
              <a href="#" className="text-aerospace-400 hover:text-drone-400 transition"><Github size={20} /></a>
              <a href="#" className="text-aerospace-400 hover:text-drone-400 transition"><Linkedin size={20} /></a>
              <a href="#" className="text-aerospace-400 hover:text-drone-400 transition"><Mail size={20} /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-aerospace-700 pt-8 text-center text-aerospace-400 text-sm">
          <p>&copy; 2024 AeroLab Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
