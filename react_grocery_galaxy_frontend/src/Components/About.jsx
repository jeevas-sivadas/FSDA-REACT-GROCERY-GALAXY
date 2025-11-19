// Import the image from the src folder (Assets is a folder in the src directory)
import AboutImg from '../Assets/About_Section.jpg';  // Ensure the image is in the correct directory

const About = () => {
  return (
    <div className="p-6 sm:p-8 md:p-12 text-center bg-black">
      <h1 className="text-3xl sm:text-4xl text-yellow-400 font-bold">About Us</h1>
      
      {/* Flexbox container to align image on the left and content on the right */}
      <div className="flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto">
        {/* Image on the left */}
        <div className="w-full md:w-1/2 flex justify-center mb-6 md:mb-0">
          <img 
            src={AboutImg}  // This uses the imported image variable
            alt="About Us" 
         className="w-[90%] sm:w-[80%] md:w-[500px] h-auto max-h-[500px] rounded-lg object-cover shadow-lg"
          />
        </div>

        {/* Content on the right */}
        <div className="w-full md:w-1/2 text-left px-4">
          <p className="text-white text-base sm:text-lg mt-4 leading-relaxed">
            Welcome to our website! We are dedicated to providing the best user experience with modern technologies. Our team is passionate about innovation and delivering high-quality products.
          </p>
          <p className="text-white text-base sm:text-lg mt-4 leading-relaxed">
            Feel free to browse around, and don't hesitate to contact us for more information. We look forward to connecting with you.
          </p>
          <h2 className="text-xl sm:text-2xl text-yellow-400 mt-2" >Our Mission</h2>
          <p className="text-white text-base sm:text-lg mt-4 leading-relaxed">
            Our mission is to create solutions that improve the way people interact with technology. We aim to bring cutting-edge features and user-centric designs to every project we undertake.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
