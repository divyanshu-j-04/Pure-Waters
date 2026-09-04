import React, { useMemo, memo } from "react";
import BigScreenHome from "../components/BigScreenHome";
import SmallScreenHome from "../components/SmallScreenHome";
import { useAuth } from "../contexts/AuthContext";

const Home = () => {
  const { user } = useAuth();

  const renderedBigScreen = useMemo(() => <BigScreenHome user={user} />, [user]);
  const renderedSmallScreen = useMemo(() => <SmallScreenHome user={user} />, [user]);

  return (
    <>
      <div className="hidden lg:block">
        {renderedBigScreen}
      </div>
      <div className="lg:hidden">
        {renderedSmallScreen}
      </div>
    </>
  );
};

export default memo(Home);

