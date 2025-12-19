import { useRef, useState } from "react";
import user from "./user.jpg"

const App = () => {
  const Menus = ["Profile", "Settings", "Support", "Logout"];
  const [open, setOpen] = useState(false);

  const menuRef = useRef();
  const imgRef = useRef();

  window.addEventListener("click", (e) => {
      if(e.target !== menuRef.current && e.target !== imgRef.current){
            setOpen(false);
      }
  })

  return (
    <>
         <div className="flex flex-row justify-center items-center">
                <h1 className="text-4xl font-bold text-gray-800 mb-1 mt-10">Outside Click</h1>
         </div>

        <div className="flex h-screen justify-center bg-gray-200 pt-16">
          <div className="relative">
              <img ref={imgRef} src={user} alt="user" className="h-40 w-40 object-cover border-4 border-gray-300 rounded-full cursor-pointer" onClick={() => setOpen(!open)}/>
              
              {open && (
                  <div ref={menuRef} className="absolute -left-0 top-38 w-40 bg-white p-4 shadow-lg rounded">
                  <ul>
                      {Menus.map((menu) => (
                         <li key={menu} className="cursor-pointer rounded p-2 text-lg hover:bg-gray-200" onClick={() => setOpen(false)}>{menu}</li>
                      ))}
                  </ul>
              </div>
              )}
          </div>
      </div>
    </>
      
  );
};

export default App;