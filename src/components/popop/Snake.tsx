
  import { useEffect, useRef, useState } from "react";

  type Direction = "up" | "down" | "left" | "right";
  type Difficulty = "facile" | "moyen" | "difficile";
  type Food = {
    x: number;
    y: number;
    type: "🍓" | "🍎" | "🍪";
  };

  type SnakeProps = {
    onEnd: (score: number, performance: number, bonusXp?: number) => void;
    onBack: () => void;
  };

  const COLS = 12;
  const ROWS = 18;
  const POINTS_PER_FOOD = 10;

  const SPEEDS: Record<Difficulty, number> = {
    facile: 220,
    moyen: 160,
    difficile: 110,
  };

  const INITIAL_SNAKE = [
    { x: 5, y: 9 },
    { x: 4, y: 9 },
    { x: 3, y: 9 },
  ];

  const FOOD_TYPES: Food["type"][] = ["🍓", "🍎", "🍪"];

  function opposite(a: Direction, b: Direction) {
    return (
      (a === "up" && b === "down") ||
      (a === "down" && b === "up") ||
      (a === "left" && b === "right") ||
      (a === "right" && b === "left")
    );
  }

  function createFood(occupied: { x: number; y: number }[]): Food {
    let position: { x: number; y: number };

    do {
      position = {
        x: Math.floor(Math.random() * COLS),
        y: Math.floor(Math.random() * ROWS),
      };
    } while (
      occupied.some(
        (part) => part.x === position.x && part.y === position.y,
      )
    );

    return {
      ...position,
      type: FOOD_TYPES[Math.floor(Math.random() * FOOD_TYPES.length)],
    };
  }

  export default function Snake({ onEnd, onBack }: SnakeProps) {
      console.log("🐍 SNAKE EST BIEN MONTÉ");
    const [difficulty, setDifficulty] = useState<Difficulty>("facile");
    const [started, setStarted] = useState(false);
    const [paused, setPaused] = useState(false);
    const [gameOver, setGameOver] = useState(false);
    const [snake, setSnake] = useState(INITIAL_SNAKE);
    const [foods, setFoods] = useState<Food[]>([]);
    const [score, setScore] = useState(0);

    const snakeRef = useRef(INITIAL_SNAKE);
    const foodsRef = useRef<Food[]>([]);
    const directionRef = useRef<Direction>("right");
    const lastDirectionRef = useRef<Direction>("right");
    const scoreRef = useRef(0);

    const startGame = (level: Difficulty) => {
      const initialFoods = [createFood(INITIAL_SNAKE)];

      setDifficulty(level);
      setSnake(INITIAL_SNAKE);
      setFoods(initialFoods);
      setScore(0);
      setPaused(false);
      setGameOver(false);
      setStarted(true);

      snakeRef.current = INITIAL_SNAKE;
      foodsRef.current = initialFoods;
      directionRef.current = "right";
      lastDirectionRef.current = "right";
      scoreRef.current = 0;
    };

    const changeDirection = (next: Direction) => {
      if (
        !started ||
        paused ||
        gameOver ||
        opposite(next, lastDirectionRef.current)
      ) {
        return;
      }

      directionRef.current = next;
    };

    useEffect(() => {
      if (!started || paused || gameOver) return;

      const move = () => {
        const currentSnake = snakeRef.current;
        const head = currentSnake[0];
        const direction = directionRef.current;

        let nextHead = { ...head };

        if (direction === "up") nextHead.y -= 1;
        if (direction === "down") nextHead.y += 1;
        if (direction === "left") nextHead.x -= 1;
        if (direction === "right") nextHead.x += 1;

        const canCrossWalls = difficulty !== "difficile";

        if (canCrossWalls) {
          nextHead.x = (nextHead.x + COLS) % COLS;
          nextHead.y = (nextHead.y + ROWS) % ROWS;
        } else if (
          nextHead.x < 0 ||
          nextHead.x >= COLS ||
          nextHead.y < 0 ||
          nextHead.y >= ROWS
        ) {
          setGameOver(true);
          return;
        }

        const eatenFood = foodsRef.current.some(
          (food) => food.x === nextHead.x && food.y === nextHead.y,
        );

        const nextSnake = [
          nextHead,
          ...(eatenFood ? currentSnake : currentSnake.slice(0, -1)),
        ];

        const hitSelf = nextSnake
          .slice(1)
          .some(
            (part) => part.x === nextHead.x && part.y === nextHead.y,
          );

        if (hitSelf) {
          setGameOver(true);
          return;
        }

        snakeRef.current = nextSnake;
        lastDirectionRef.current = direction;
        setSnake(nextSnake);

        if (eatenFood) {
          const nextScore = scoreRef.current + POINTS_PER_FOOD;
          scoreRef.current = nextScore;
          setScore(nextScore);

          const remainingFoods = foodsRef.current.filter(
            (food) => food.x !== nextHead.x || food.y !== nextHead.y,
          );

          const targetFoodCount = nextSnake.length >= 8 ? 2 : 1;

          while (remainingFoods.length < targetFoodCount) {
            remainingFoods.push(
              createFood([...nextSnake, ...remainingFoods]),
            );
          }

          foodsRef.current = remainingFoods;
          setFoods(remainingFoods);
        }
      };

      const interval = window.setInterval(move, SPEEDS[difficulty]);

      return () => window.clearInterval(interval);
    }, [started, paused, gameOver, difficulty]);

    useEffect(() => {
      if (!started || paused || gameOver) return;

      const handleKeyDown = (event: KeyboardEvent) => {
        const keys: Record<string, Direction> = {
          ArrowUp: "up",
          ArrowDown: "down",
          ArrowLeft: "left",
          ArrowRight: "right",
        };

        const direction = keys[event.key];

        if (direction) {
          event.preventDefault();
          changeDirection(direction);
        }

        if (event.key === " " || event.key === "Escape") {
          event.preventDefault();
          setPaused((value) => !value);
        }
      };

      window.addEventListener("keydown", handleKeyDown);

      return () => window.removeEventListener("keydown", handleKeyDown);
    }, [started, paused, gameOver]);

    const touchStart = useRef<{ x: number; y: number } | null>(null);

    const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
      const touch = event.touches[0];
      touchStart.current = { x: touch.clientX, y: touch.clientY };
    };

    const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
      if (!touchStart.current) return;

      const touch = event.changedTouches[0];
      const dx = touch.clientX - touchStart.current.x;
      const dy = touch.clientY - touchStart.current.y;

      touchStart.current = null;

      if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;

      if (Math.abs(dx) > Math.abs(dy)) {
        changeDirection(dx > 0 ? "right" : "left");
      } else {
        changeDirection(dy > 0 ? "down" : "up");
      }
    };

    const finishGame = () => {
    const finalScore = scoreRef.current;
    const performance = Math.min(100, Math.round((finalScore / 100) * 100));
    onEnd(finalScore, performance);
  };

    const snakeColor =
      snake.length >= 14
        ? "bg-teal-400"
        : snake.length >= 8
          ? "bg-emerald-400"
          : "bg-emerald-200";

    return (
      <div className="relative z-20 mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col gap-4 overflow-y-auto p-5">
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="rounded-full bg-card px-4 py-2 text-sm font-bold shadow-soft"
          >
            ← Retour
          </button>

          <div className="rounded-full bg-card px-4 py-2 text-sm font-bold shadow-soft">
            🍓 {score} points
          </div>
        </div>

        {!started ? (
          <div className="rounded-3xl bg-card p-5 text-center shadow-soft">
            <div className="mb-2 text-5xl">🐍</div>
            <h2 className="font-display text-2xl font-bold">Snake Pop’Op</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Attrape les friandises et fais grandir ton serpent !
            </p>

            <div className="mt-6 space-y-3">
              {(
                [
                  ["facile", "🌱 Facile", "Vitesse lente"],
                  ["moyen", "🌿 Moyen", "Vitesse modérée"],
                  ["difficile", "⚡ Difficile", "Vitesse rapide, murs dangereux"],
                ] as const
              ).map(([level, title, description]) => (
                <button
                  key={level}
                  onClick={() => startGame(level)}
                  className="w-full rounded-2xl border-2 border-border bg-background p-3 text-left transition hover:border-primary"
                >
                  <span className="block font-bold">{title}</span>
                  <span className="text-xs text-muted-foreground">
                    {description}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between rounded-2xl bg-card px-4 py-3 shadow-soft">
              <div>
                <p className="text-xs text-muted-foreground">Difficulté</p>
                <p className="font-bold capitalize">{difficulty}</p>
              </div>

              <button
                onClick={() => setPaused((value) => !value)}
                disabled={gameOver}
                className="rounded-full bg-secondary px-4 py-2 text-sm font-bold disabled:opacity-50"
              >
                {paused ? "▶ Reprendre" : "Ⅱ Pause"}
              </button>
            </div>

            <div
              className="relative mx-auto w-full max-w-[340px] overflow-hidden rounded-3xl border-4 border-emerald-200 bg-[#F0FAF3] p-2 shadow-inner"
              style={{ touchAction: "none" }}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div
                className="grid h-[min(43vh,350px)] w-full gap-[3px]"
                style={{
                  gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`,
                  gridTemplateRows: `repeat(${ROWS}, minmax(0, 1fr))`,
                }}
              >
                {Array.from({ length: COLS * ROWS }, (_, index) => {
                  const x = index % COLS;
                  const y = Math.floor(index / COLS);

                  const snakeIndex = snake.findIndex(
                    (part) => part.x === x && part.y === y,
                  );
                  const isHead = snakeIndex === 0;
                  const food = foods.find(
                    (item) => item.x === x && item.y === y,
                  );

                  return (
                    <div
                      key={index}
                      className="flex items-center justify-center rounded-sm"
                    >
                      {snakeIndex !== -1 && (
                        <div
                          className={`relative aspect-square w-[92%] shrink-0 rounded-full ${
                            isHead
                              ? "scale-110 border-2 border-emerald-700 bg-emerald-500"
                              : snakeColor
                          }`}
                        >
                          {isHead && (
                            <span className="absolute inset-0 flex items-center justify-center gap-[3px]">
                              <span className="h-[4px] w-[4px] rounded-full bg-black" />
                              <span className="h-[4px] w-[4px] rounded-full bg-black" />
                            </span>
                          )}
                          {!isHead && snake.length >= 14 && (
                            <span className="absolute right-0 top-0 h-1 w-1 rounded-full bg-white/80" />
                          )}
                        </div>
                      )}

                      {food && (
                        <span className="text-[clamp(10px,3vw,19px)] leading-none">
                          {food.type}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {(paused || gameOver) && (
                <div className="absolute inset-0 flex items-center justify-center bg-white/75 p-5 backdrop-blur-sm">
                  <div className="w-full rounded-3xl bg-card p-5 text-center shadow-xl">
                    <div className="text-4xl">{gameOver ? "🐍" : "⏸️"}</div>
                    <h3 className="mt-2 font-display text-xl font-bold">
                      {gameOver ? "Partie terminée !" : "Pause"}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {gameOver
                        ? `Tu as récolté ${score} points !`
                        : "Ton serpent attend sagement."}
                    </p>

                    {gameOver ? (
                      <div className="mt-4 space-y-2">
                        <button
                          onClick={finishGame}
                          className="w-full rounded-full bg-primary px-4 py-3 font-bold text-primary-foreground"
                        >
                          Valider ma partie
                        </button>
                        <button
                          onClick={() => startGame(difficulty)}
                          className="w-full rounded-full bg-secondary px-4 py-3 font-bold"
                        >
                          ↻ Rejouer
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setPaused(false)}
                        className="mt-4 w-full rounded-full bg-primary px-4 py-3 font-bold text-primary-foreground"
                      >
                        Reprendre
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="mx-auto grid max-w-[230px] grid-cols-3 gap-2">
              <div />
              <button
                onClick={() => changeDirection("up")}
                className="aspect-square flex items-center justify-center rounded-xl bg-card text-xl font-bold shadow-soft"
                aria-label="Haut"
              >
                ↑
              </button>
              <div />
              <button
                onClick={() => changeDirection("left")}
                className="aspect-square flex items-center justify-center rounded-xl bg-card text-xl font-bold shadow-soft"
                aria-label="Gauche"
              >
                ←
              </button>
              <button
                onClick={() => changeDirection("down")}
                className="aspect-square flex items-center justify-center rounded-xl bg-card text-xl font-bold shadow-soft"
                aria-label="Bas"
              >
                ↓
              </button>
              <button
                onClick={() => changeDirection("right")}
                className="aspect-square flex items-center justify-center rounded-xl bg-card text-xl font-bold shadow-soft"
                aria-label="Droite"
              >
                →
              </button>
            </div>

            <p className="text-center text-xs text-muted-foreground">
              Utilise les flèches ou glisse ton doigt sur le terrain.
            </p>
          </>
        )}
      </div>
    );
  }
