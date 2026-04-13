const ContactSection = () => {
  const handleForm = (e) => {
    e.preventDefault();
    // Handle form submission
  };

  return (
    <section className="w-full">
      <div className="bg-white rounded-4xl shadow-2xl overflow-hidden border border-slate-200/50">
        <div className="grid lg:grid-cols-2">
          {/* Left Side */}
          <div className="bg-linear-to-br from-blue-900 via-blue-800 to-slate-900 px-8 lg:px-12 py-12 text-white flex flex-col justify-between min-h-125">
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold leading-tight">
                Let's Connect
              </h2>
              <p className="text-slate-300 leading-relaxed">
                I'm always interested in new opportunities and exciting
                projects. Whether you have a question or just want to say hi,
                feel free to reach out. I'll do my best to get back to you as
                soon as possible!
              </p>
            </div>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-white text-lg">📧</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-300 mb-1">
                    Email
                  </p>
                  <p className="text-white font-medium">
                    abhishekdhiman2001@gmail.com
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-white text-lg">📱</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-300 mb-1">
                    Phone
                  </p>
                  <p className="text-white font-medium">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-white text-lg">📍</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-300 mb-1">
                    Location
                  </p>
                  <p className="text-white font-medium">Delhi, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="px-8 lg:px-12 py-12 bg-white">
            <form onSubmit={handleForm} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">
                    First Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your first name"
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">
                    Last Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your last name"
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter email address"
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  Message
                </label>
                <textarea
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
