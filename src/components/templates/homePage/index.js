import FAQ from "@/templates/homePage/FAQ/index";
import Support from "@/templates/homePage/support/index";
import Features from "@/templates/homePage/features/index";
import GoogleAds from "@/templates/homePage/googleAds/index";
import Migration from "@/templates/homePage/migration/index";
import Services from "@/templates/homePage/newServices/index";
import ServicesList from "@/templates/homePage/servicesList/index";
import UsersComments from "@/templates/homePage/usersComments/index";
import SearchDomains from "@/templates/homePage/searchDomains/index";
import CustomersLogos from "@/templates/homePage/customersLogos/index";
import AllHostingServices from "@/templates/homePage/allHostingServices/index";
import BertinaDescription from "@/templates/homePage/bertinaDescription/index";

function HomePage() {
  return (
    <main className="mt-[145px]">
      <BertinaDescription />
      <SearchDomains />
      <Services />
      <ServicesList />
      <Support />
      <Features />
      <Migration />
      <GoogleAds />
      <AllHostingServices />
      <FAQ />
      <UsersComments />
      <CustomersLogos />
    </main>
  );
}

export default HomePage;
