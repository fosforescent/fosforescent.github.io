import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Sheet,
  SheetContent,
  // SheetDescription,
  // SheetOverlay,
  // SheetHeader,
  // SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Button,
} from "@/components/ui/button"


import {
  HamburgerMenuIcon,
  GitHubLogoIcon,
  // EnvelopeClosedIcon,
  // FileTextIcon,
  // PersonIcon,
  // MagicWandIcon,
  HomeIcon
} from '@radix-ui/react-icons'


export default function NavBar() {

  const classFunc = ({ isActive, isPending }: {isActive: boolean, isPending: boolean}) =>
    isActive
      ? "active"
      : isPending
      ? "pending"
      : ""

    const [open, setOpen] = useState(false);
  return (
    <div style={{
      padding: '5px 6vw',
      position: 'relative',
      zIndex: 7,
    }}>
      <Sheet  open={open} onOpenChange={setOpen}  >
        <SheetTrigger asChild>
          <Button variant="ghost" className="hover:bg-whispyblue/5" style={{
            zIndex: 9,
          }} ><><HamburgerMenuIcon /> &nbsp; Menu</></Button> 
        </SheetTrigger>
        <SheetContent className="w-[400px] sm:w-[540px] border-none p-0 bg-transparent">
          {/* <SheetHeader>
            <SheetTitle>Where to?</SheetTitle>
          </SheetHeader> */}
          <div style={{
              width: '100%',
              height: '100%',  
            }}
            className="bg-gradient-to-l from-zinc-950/50 via-zinc-900/60 via-zinc-900/30 to-zinc-900/0"
          >
            <div
              className={`
                bg-gradient-to-t from-fosred/10 via-cyan-600/10 to-emerald-900/30 
                p-10 
                `} 
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                boxSizing: 'border-box',
                paddingBottom: "2rem",
                height: "100%",
                "maskImage": "linear-gradient(to left, black, rgba(0,0,0,200) 80%, transparent)"
              }}>
              <p>
                <Button variant="ghost" className="hover:bg-whispyblue/5" >
                  <NavLink to="/about" reloadDocument className={classFunc} onClick={() => setOpen(false)}> Home <HomeIcon className="inline text-fospurp/90" height={"1.5rem"} width={"1.5rem"}/></NavLink>
                </Button>
              </p>
              {/* <p>
                <Button variant="ghost" className="hover:bg-whispyblue/5" >
                <NavLink to="/about" reloadDocument className={classFunc} onClick={() => setOpen(false)}> About </NavLink>
                </Button>
              </p> */}
              <p>
                <Button variant="ghost" className="hover:bg-whispyblue/5" >
                {/* <a className={`text-popover-foreground inline-block drop-shadow-lg`}>Contact</a> */}
                  <NavLink to="/uses" reloadDocument className={classFunc} onClick={() => setOpen(false)}> Uses </NavLink>
                </Button>
              </p>
              <p>
                <Button variant="ghost" className="hover:bg-whispyblue/5" >
                {/* <a className={`text-popover-foreground inline-block drop-shadow-lg`}>Contact</a> */}
                  <NavLink to="/register" reloadDocument className={classFunc} onClick={() => setOpen(false)}> Register </NavLink>
                </Button>
              </p>
              <p>
                <Button variant="ghost" className="hover:bg-whispyblue/5" >
                {/* <a className={`text-popover-foreground inline-block drop-shadow-lg`}>Contact</a> */}
                  <NavLink to="https://fosforescent.substack.com/" reloadDocument className={classFunc} onClick={() => setOpen(false)} target="_blank">Blog </NavLink>
                </Button>
              </p>
              <p>
                <Button variant="ghost" className="hover:bg-whispyblue/5" >
                  {/* <a className={`text-popover-foreground inline-block drop-shadow-lg`} onClick={() => setOpen(false)} target="_blank" href="https://github.com/fosforescent"> Github <GitHubLogoIcon className="inline text-fospurp" /></a> */}
                </Button>
              </p>
              {/* <p>
                <Button variant="ghost" className="hover:bg-whispyblue/5" >
                <a className={`text-popover-foreground inline-block drop-shadow-lg`}>Contribute</a> */}
                  {/* <NavLink reloadDocument className={classFunc} > Contribute </NavLink> */}
                {/* </Button>
              </p> */}
            </div>
          </div>
        </SheetContent>
      </Sheet>

    </div>
  )
  
}