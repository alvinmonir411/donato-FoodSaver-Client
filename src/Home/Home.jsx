import React from "react";
import Slider from "../ComonComponent/Slider";
import FeatureDonationsLanding from "../LandingPageComponent/FeatureDonationsLanding";
import LatestCharityRequests from "../LandingPageComponent/LatestCharityRequests";
import ImpactStats from "../LandingPageComponent/ImpactStats";

const Home = () => {
  return (
    <div>
      <div>
        <Slider />
        <FeatureDonationsLanding />
        <LatestCharityRequests />
        <ImpactStats />
      </div>
    </div>
  );
};

export default Home;
