import React from "react";
import Slider from "../ComonComponent/Slider";
import FeatureDonationsLanding from "../LandingPageComponent/FeatureDonationsLanding";
import LatestCharityRequests from "../LandingPageComponent/LatestCharityRequests";

const Home = () => {
  return (
    <div>
      <div>
        <Slider />
        <FeatureDonationsLanding />
        <LatestCharityRequests />
      </div>
    </div>
  );
};

export default Home;
