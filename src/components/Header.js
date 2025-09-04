
export default function Header() {

const Buttons = ["Home", "About", "Contact", "Blog", "Careers"];

  return (
    <div className="header width-[100%] h-[10vh] bg-[grey]  flex mt-[1rem] justify-around">
        <div className="headerLogo"></div>
        <div className="headerButtons">
            <ul className="flex justify-center">
                {Buttons.map((button, index) => (
                    <li key={index+1} className="mx-4 cursor-pointer font-mono">{button}</li>
                ))}
            </ul>
        </div>
    </div>
  )
}
