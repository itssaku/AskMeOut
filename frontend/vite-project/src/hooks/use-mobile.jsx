import { useEffect, useState } from "react";

const MOBILE_BREAKPOINT = 768;  //This defines the screen width below which a device is considered "mobile" (in pixels). Here, any screen less than 768px wide is mobile.


//UNDERSTAND THIS :

export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(undefined);  //undefined: initial value (you don’t know screen size yet)

  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);

    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };

    mql.addEventListener("change", onChange);
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);

    return () => {
      mql.removeEventListener("change", onChange);
    };
  }, []);  //runs only on first render

  return !!isMobile;
}



//Explanation of  Code :
/*

export function useIsMobile() {
  🛠️ Defining a custom hook
  This is a custom hook called useIsMobile, which will return true or false depending on whether the screen size is mobile.
  

    const [isMobile, setIsMobile] = useState(undefined);
  📦 Using state to track screen size
  
  isMobile: current value (true or false)
  
  setIsMobile: function to update the value
  
  undefined: initial value (you don’t know screen size yet)


    useEffect(() => {
  ⚙️ useEffect runs when the component mounts
  This code runs once when the hook is used, like setting up listeners when the component appears.
  


      const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
  🔍 Create a media query listener
  window.matchMedia checks if the screen matches a specific CSS media query.
  
  Here: screen width is less than 767px (768 - 1)
  
  mql will be an object that can notify us when screen size changes.
  

      const onChange = () => {
        setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
      };
  📞 Function to update mobile state
  This function:
  
  Checks if window.innerWidth is less than 768
  
  Updates isMobile using setIsMobile
  
  This will be called when the screen resizes.

  

      mql.addEventListener("change", onChange);
  🎧 Listen for changes in screen width
  When the screen crosses the 768px breakpoint (in or out of mobile), this triggers onChange.


      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
  📌 Set initial mobile state
  This sets isMobile immediately when the hook runs for the first time — in case the screen is already mobile.
  

      return () => {
        mql.removeEventListener("change", onChange);
      };
  🧹 Cleanup function
  This removes the event listener when the component unmounts, to prevent memory leaks or bugs.
  


    }, []);
  🚨 Empty dependency array
  Means the effect runs once on mount, and the cleanup runs on unmount — just like componentDidMount in class components.
  
  

    return !!isMobile;
  🔁 Return a boolean value
  This ensures isMobile is always returned as a boolean:
  
  !!undefined → false
  
  !!true or !!false → unchanged
  
  So the hook will always return either true or false, never undefined.


*/


//WHAT ARE HOOKS IN REACT.Js  ???

/*

Hooks are built-in functions introduced in React 16.8 that allow you to use state and other React features (like lifecycle methods, context, refs, etc.) inside functional components.

Hooks = Tools to give function components more power.


Remember things (like a counter value) → using useState

Do something after rendering (when a state changes) → using useEffect

Share logic between components → using custom hooks


//Custom hooks :  Custom Hooks are your own functions that use built-in React hooks (like useState, useEffect, etc.) to reuse logic across components.

*/


