import countryFacts from "../api/countryData.json";

export const About = () => {
  return (
    <section className="section-about conatainer">
      <h2 className="container-title">
        Here are the Interesting Facts
        <br />
        we’re proud of
        <div className="gradient-cards">
          {countryFacts.map((country) => {
            const { id, countryName, capital, population, interestingFact } =
              country;
            return (
              <div className="card" key={id}>
                <div className="container-card bg-blue-box">
                  <p className="card-title">{countryName}</p>
                  <p>
                    <span className="card-description">capital:</span>
                    {capital}
                  </p>
                  <p>
                    <span className="card-description">population:</span>
                    {population}
                  </p>
                  <p>
                    <span className="card-description">interestingFact:</span>
                    {interestingFact}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </h2>
    </section>
  );
};
