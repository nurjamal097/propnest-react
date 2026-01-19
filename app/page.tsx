import React from "react";

export default function Home() {
  return (
    <section className="hero-area">
      <div className="hero-thumb text-center">
        <img src="/assets/imgs/hero/hero-img1.png" alt="Hero Img" />
      </div>

      <div className="hero-content">
        <h1 className="hero-title">
          Find The <span>Perfect</span> Home
        </h1>

        <div className="hero-section-text">
          <p className="mb-20">
            THIS LUXURIOUS COASTAL VILLA IN MALIBU BOASTS SWEEPING OCEANVIEWS,
            MODERN OPEN-CONCEPT DESIGN.
          </p>
          <p>
            RELAX WITH AN INFINITY POOL, VIBRANT GARDENS, AND PRIVATE BEACH
            ACCESSOR THE ULTIMATE SEASIDE RETREAT.
          </p>

          <div className="hero-btn">
            <a href="#" className="primary-btn">
              <span className="bd-primary-btn-arrow arrow-right">
                <i className="fa-regular fa-arrow-right"></i>
              </span>
              <span className="bd-primary-btn-text">VIEW PROPERTIES</span>
              <span className="bd-primary-btn-circle"></span>
              <span className="bd-primary-btn-arrow arrow-left">
                <i className="fa-regular fa-arrow-right"></i>
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className="hero-large-text">HAVEN</div>

      <div className="boking-wrapper">
        <div className="boking-tab-wrapper">
          <ul className="nav boking-tab">
            <li className="nav-item">
              <a href="#rent" className="nav-link active" data-bs-toggle="tab">
                For Rent
              </a>
            </li>
            <li className="nav-item">
              <a href="#sale" className="nav-link" data-bs-toggle="tab">
                For Sale
              </a>
            </li>
          </ul>
        </div>

        <div className="hero-booking">
          <div className="tab-content">
            <div className="tab-pane fade show active" id="rent">
              <form>
                <div className="booking-field">
                  <div className="booking-single-field">
                    <div className="field-name">Looking For</div>
                    <input type="text" placeholder="Search Keyword" />
                  </div>

                  <div className="booking-single-field">
                    <div className="field-name">Location</div>
                    <select defaultValue="1" className="nice-select">
                      <option value="1">Asia</option>
                      <option value="2">Europe</option>
                      <option value="3">United</option>
                    </select>
                  </div>

                  <div className="booking-single-field">
                    <div className="field-name">Bedrooms</div>
                    <input type="text" placeholder="Search Keyword" />
                  </div>

                  <div className="booking-single-field">
                    <div className="field-name">Your Budget</div>
                    <input type="text" placeholder="Search Keyword" />
                  </div>

                  <button type="button" className="filter-search-btn">
                    <img
                      src="/assets/imgs/icon/filter-bar.png"
                      alt="Icon"
                    />
                    {/* <img src="/assets/imgs/icon/filter-bar.png" alt="Icon" /> */}
                  </button>

                  <button type="submit" className="search-btn">
                    Search
                  </button>

                  <div className="filter-group-checkbox">
                    <h6 className="mb-10">Facilities:</h6>

                    <div className="facilities-group filter-grid-6">
                      <fieldset className="facilities-items">
                        <input type="checkbox" id="fac1" defaultChecked />
                        <label htmlFor="fac1" className="facilities-title">
                          Basement
                        </label>
                      </fieldset>

                      <fieldset className="facilities-items">
                        <input type="checkbox" id="fac2" />
                        <label htmlFor="fac2" className="facilities-title">
                          Cable TV
                        </label>
                      </fieldset>

                      <fieldset className="facilities-items">
                        <input type="checkbox" id="fac3" />
                        <label htmlFor="fac3" className="facilities-title">
                          Air Condition
                        </label>
                      </fieldset>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
