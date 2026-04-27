import { createBrowserRouter } from "react-router";
import Header from '../Components/HomePage/Header'
import Introduction from '../Components/HomePage/Introduction'
import Brands from '../Components/HomePage/Brands'
import NewArrivalsSection from '../Components/HomePage/NewSellingProductsSection/NewArrivalsSection'
import TopSellingSection from "../Components/HomePage/NewSellingProductsSection/TopSellingSection";
import TypeSection from "../Components/HomePage/TypeSection"
import Comments from "../Components/HomePage/Comments"
import EmailSubscription from "../Components/HomePage/EmailSubscription";
import Footer from "../Components/HomePage/Footer"
import '../default.css'

const Route = createBrowserRouter([
    {
        path: "/",
        element:
            <div>
                <Header />
                <Introduction />
                <Brands />
                <NewArrivalsSection />
                <TopSellingSection />
                <TypeSection />
                <Comments />
                <EmailSubscription/>
                <Footer />
            </div>
    }
])

export default Route;