import {Navbar} from "../nav/Navbar.tsx";
import {Main} from "../main/Main.tsx";
import {Footer} from "../Footer/Footer.tsx";

export function DefaultLayout() {
    return (
        <>
            <Navbar/>
                <Main/>
            <Footer/>
        </>
    );
}