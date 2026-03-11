const Contact = () => {
  return (
    <div id="contact" className="py-20 bg-gray-900 px-6">
      <h2 className="text-[rgb(220,220,220)] font-bold text-center mb-8 text-3xl" >Contact Me</h2>
      <div className="max-w-md mx-auto">
        <input 
          type="text"
          placeholder="Your Name"
          className="w-full mb-4 p-3 rounded bg-gray-800 text-[#DCDCDC] font-bold"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full mb-4 p-3 rounded bg-gray-800 text-[#DCDCDC] font-bold" 
        />
        <textarea
          placeholder="Your Message"
          className="w-full mb-4 p-3 rounded bg-gray-800 text-[#DCDCDC] font-bold"
        />
        <button className="w-full bg-blue-500 py-3 rounded hover:bg-blue-600 font-bold">
          Send Message
        </button>
      </div>
    </div>
  );
};

export default Contact;