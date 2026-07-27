import { createRootRoute, Outlet, Link } from "@tanstack/react-router";
import { countries, uniqueCountryName } from "../data/countriesData";

export const Route = createRootRoute({
  component: () => (
    <>
      <nav className="w-7xl flex mx-auto justify-between">
        <a href="/" className="font-bold">
          Logo Here
        </a>

        <div className="flex gap-4">
          {uniqueCountryName.map((countryName) => (
            <div className="relative group">
              <Link
                key={countryName}
                to="/countries/$countryName"
                params={{ countryName: countryName }}
              >
                {countryName}
              </Link>

              <ul className="hidden absolute w-100 group-hover:block">
                {countries
                  .filter((country) => country.name === countryName)
                  .map((country) => (
                    <li>
                      <Link
                        to="/countries/$countryName"
                        params={{ countryName: countryName }}
                        search={{ city: country.city }}
                      >
                        {country.city}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>

      <Outlet />
    </>
  ),
});
