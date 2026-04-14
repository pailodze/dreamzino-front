'use client';
import { useEffect, useRef, useState } from 'react';
import { gamesService } from '@/shared/services/game.service';
import { IGame } from '@/shared/types/interfaces/game.interface';
import { Controller, useForm } from 'react-hook-form';
import { useRouter } from '@/i18n/navigation';
import useSearchStore from '@/shared/stores/search.store';

const Search = () => {
  const [games, setGames] = useState<IGame[]>([]);
  const [selectedGameIndex, setSelectedGameIndex] = useState<number>(0);
  const searchResultsRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { control, watch, setValue } = useForm<{ name: string }>({
    defaultValues: {
      name: '',
    },
  });
  const { isOpen, toggleIsOpen } = useSearchStore();

  const name = watch('name');

  useEffect(() => {
    setGames([]);
    if (name.trim().length) {
      gamesService.getGames({ name }).then((res) => {
        setGames(res.data);
      });
    }
  }, [name]);

  const onArrowDown = () => {
    if (selectedGameIndex === games.length - 1) {
      return;
    }
    setSelectedGameIndex((prevState) => prevState + 1);
    if (searchResultsRef.current) {
      const element = searchResultsRef.current;
      requestAnimationFrame(() => {
        element.scrollTo({
          top: element.scrollTop + 160,
          behavior: 'smooth',
        });
      });
    }
  };

  const onArrowUp = () => {
    if (selectedGameIndex === 0) {
      return;
    }
    setSelectedGameIndex((prevState) => prevState - 1);
    if (searchResultsRef.current) {
      const element = searchResultsRef.current;
      requestAnimationFrame(() => {
        element.scrollTo({
          top: element.scrollTop - 160,
          behavior: 'smooth',
        });
      });
    }
  };

  const onGameSelect = (item?: IGame) => {
    if (!games.length) {
      return;
    }

    const game = item ? item : games[selectedGameIndex];
    resetToInitialStates();
    router.push(`/game/${game.slug}`);
  };

  const onRandomGameClick = async () => {
    const game = await gamesService.getRandomGame();
    resetToInitialStates();
    router.push(`/game/${game.data.slug}`);
  };

  const resetToInitialStates = () => {
    toggleIsOpen();
    setGames([]);
    setValue('name', '');
  };

  const onCategoryClick = (url: string) => {
    resetToInitialStates();
    router.push(url);
  };

  return (
    <>
      <div
        onClick={toggleIsOpen}
        className="items-center cursor-pointer hidden lg:flex w-[296px] h-8 px-4 gap-2 rounded-full bg-card-mid text-secondary-icon"
      >
        <svg
          className="w-3.5 h-3.5 shrink-0"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 20 20"
        >
          <path
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
          />
        </svg>
        <span className="font-montserrat font-medium text-[12.8px] text-secondary truncate">Search for Games, Events, and More...</span>
      </div>
      <div
        className={`${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}  transition-opacity fixed left-0 top-0 h-dvh w-screen backdrop-blur-lg z-50 transform-gpu`}
      >
        <div className="z-[51] mx-2 md:mx-auto mt-10 md:max-w-screen-md">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <svg
                className="w-4 h-4 text-gray-500 dark:text-gray-400"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 20 20"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                />
              </svg>
            </div>
            <Controller
              render={({ field }) => (
                <input
                  autoComplete="off"
                  type="search"
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  name={field.name}
                  onKeyUp={(event) => {
                    if (event.code === 'ArrowDown') {
                      onArrowDown();
                    } else if (event.code === 'ArrowUp') {
                      onArrowUp();
                    } else if (event.code === 'Enter') {
                      onGameSelect();
                    }
                  }}
                  id="default-search"
                  className="block w-full p-3.5 pl-10 text-sm outline-0 text-gray-900 border border-gray-300 rounded-2xl bg-gray-50 focus:border-purple-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-purple-500"
                />
              )}
              name={'name'}
              control={control}
            />
            <button
              type="button"
              className="flex items-center text-white absolute right-1.5 top-1 bg-gradient-to-r from-purple-500 via-purple-600 to-purple-700 hover:bg-gradient-to-br focus:ring-4 dark:focus:ring-purple-800 shadow-lg shadow-purple-500/50 dark:shadow-lg dark:shadow-purple-800/80 font-medium rounded-xl text-sm px-4 py-2.5 text-center"
            >
              <svg
                className="w-5 h-5 text-gray-800 dark:text-white"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 18 20"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15.147 15.085a7.159 7.159 0 0 1-6.189 3.307A6.713 6.713 0 0 1 3.1 15.444c-2.679-4.513.287-8.737.888-9.548A4.373 4.373 0 0 0 5 1.608c1.287.953 6.445 3.218 5.537 10.5 1.5-1.122 2.706-3.01 2.853-6.14 1.433 1.049 3.993 5.395 1.757 9.117Z"
                />
              </svg>
              <span className="md:flex hidden" onClick={onRandomGameClick}>
                I&#39;m Feeling Lucky
              </span>
            </button>
            <svg
              onClick={toggleIsOpen}
              className="absolute right-1.5 -top-7 md:right-[-34px] md:top-3 cursor-pointer w-6 h-6 text-gray-800 dark:text-white "
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 20 20"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="m13 7-6 6m0-6 6 6m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
          </div>
        </div>
        <div className="z-[51] mx-2 md:mx-auto mt-4 md:max-w-screen-md">
          <div className="flex gap-5 justify-between overflow-y-scroll no-scrollbar">
            <div
              onClick={() => onCategoryClick('/category/new-games')}
              className="bg-gray-500/40 hover:bg-gray-500/50 px-5 py-2 rounded-xl text-white cursor-pointer text-sm whitespace-nowrap"
            >
              New Games
            </div>
            <div
              onClick={() => onCategoryClick('/category/popular')}
              className="bg-gray-500/40 hover:bg-gray-500/50 px-5 py-2 rounded-xl text-white cursor-pointer text-sm whitespace-nowrap"
            >
              Popular
            </div>
            <div
              onClick={() => onCategoryClick('/category/live-casino')}
              className="bg-gray-500/40 hover:bg-gray-500/50 px-5 py-2 rounded-xl text-white cursor-pointer text-sm whitespace-nowrap"
            >
              Live Casino
            </div>
            <div
              onClick={() => onCategoryClick('/category/crash-games')}
              className="bg-gray-500/40 hover:bg-gray-500/50 px-5 py-2 rounded-xl text-white cursor-pointer text-sm whitespace-nowrap"
            >
              Crash Games
            </div>
            <div
              onClick={() => onCategoryClick('/category/megaways')}
              className="bg-gray-500/40 hover:bg-gray-500/50 px-5 py-2 rounded-xl text-white cursor-pointer text-sm whitespace-nowrap"
            >
              Megaways
            </div>
            <div
              onClick={() => onCategoryClick('/providers')}
              className="bg-gray-500/40 hover:bg-gray-500/50 px-5 py-2 rounded-xl text-white cursor-pointer text-sm whitespace-nowrap"
            >
              Providers
            </div>
          </div>
        </div>
        <div
          ref={searchResultsRef}
          className="z-[51] mx-2 md:mx-auto mt-4 scroll-smooth md:max-w-screen-md overflow-y-scroll h-full pb-40 no-scrollbar"
        >
          {games.map((game, idx) => {
            const isActiveGame = selectedGameIndex === idx;

            return (
              <div
                key={game.id}
                onClick={() => {
                  onGameSelect(game);
                }}
                className={`${isActiveGame ? 'bg-gray-300/40' : 'bg-gray-300/20'} justify-between cursor-pointer hover:bg-gray-300/30 px-5 py-3 rounded-xl mb-4 flex w-full relative`}
              >
                <div className="flex">
                  <img
                    src={game.image}
                    className="w-24 h-32 rounded-lg mr-4 object-cover"
                    alt="Large avatar"
                  />
                  <div className="flex flex-col justify-center">
                    <div className="text-white text-xl">{game.name}</div>
                    <div className="text-lg text-gray-300">
                      {game.provider}
                    </div>
                  </div>
                </div>
                <div className="md:flex items-center justify-end text-white hidden">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="26"
                    height="26"
                    fill="currentColor"
                    className="bi bi-arrow-return-left"
                    viewBox="0 0 16 16"
                  >
                    <path
                      fillRule="evenodd"
                      d="M14.5 1.5a.5.5 0 0 1 .5.5v4.8a2.5 2.5 0 0 1-2.5 2.5H2.707l3.347 3.346a.5.5 0 0 1-.708.708l-4.2-4.2a.5.5 0 0 1 0-.708l4-4a.5.5 0 1 1 .708.708L2.707 8.3H12.5A1.5 1.5 0 0 0 14 6.8V2a.5.5 0 0 1 .5-.5z"
                    />
                  </svg>
                </div>
                {!game.countrySupported && (
                  <div className="absolute w-full h-full left-0 top-0 flex justify-center items-center text-lg text-white rounded-xl bg-black/50">
                    This game is not available in your country
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Search;
