import { createRootRoute, Outlet, Link } from "@tanstack/react-router";
import { countries, uniqueCountryName } from "../data/countriesData";

export const Route = createRootRoute({
  component: () => (
    <>
      <nav className="p-4 w-6xl flex justify-between flex-wrap sticky top-4 bg-white/80 p-2 rounded-md backdrop-blur-xs m-auto border border-stone-50 drop-shadow-lg">
        <a href="/" className="font-bold flex w-[3rem] h-auto relative">
          <img
            className="logo-shake-rotate-alt"
            src="/src/assets/daichi-cutie-logo.webp"
            alt="Image of Daichi"
          />
          <img
            className="absolute left-[70%] logo-shake-rotate"
            src="/src/assets/ziggy-cutie-logo.webp"
            alt="Image of Ziggy"
          />
        </a>

        <div className="flex gap-4 flex-wrap items-center-safe">
          {uniqueCountryName.map((countryName) => (
            <div className="relative group" key={countryName}>
              <Link
                key={countryName}
                to="/countries/$countryName"
                params={{ countryName: countryName }}
                className="p-2"
              >
                {countryName}
              </Link>

              <ul className="hidden absolute w-fit group-hover:block bg-white/95 p-3 rounded-md backdrop-blur-xs border border-stone-50 left-2 top-7">
                {countries
                  .filter((country) => country.name === countryName)
                  .map((country) => (
                    <li className="w-fit text-nowrap" key={country.id}>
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
