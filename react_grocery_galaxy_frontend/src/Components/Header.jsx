function Header() {
  return (
    <div>
      <div
        className="relative bg-cover bg-center sm:min-h-[250px] md:min-h-[350px] lg:min-h-[450px] flex justify-center px-5 sm:px-3 md:px-5 text-center"
        style={{ backgroundImage: "url('/src/Assets/Banner.png')" }}
      >
        <h1 className="absolute top-5 sm:top-8 md:top-10 left-1/2 transform -translate-x-1/2 
                       text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-[35px] 
                       text-yellow-400 font-bold text-center p-2"> WELCOME TO
        </h1>
      </div>
    </div>
  );
}

export default Header;
