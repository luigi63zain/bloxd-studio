import { API_CALLBACKS, API_FUNCTIONS } from "./api-catalog";
import { DEF, genList, makeNode, type Node } from "./blocks";

export type Tutorial = {
  id: string;
  title: string;
  description: string;
  level: "Beginner" | "Next step" | "Advanced";
  projectName: string;
  steps: string[];
  build: () => Node[];
};

function block(type: string, values: Record<string, string> = {}, children?: Node[]): Node {
  const node = makeNode(type);
  node.values = { ...node.values, ...values };
  if (children) node.children = children;
  return node;
}

export const TUTORIALS: Tutorial[] = [
  {
    id: "welcome-message",
    title: "Welcome every player",
    description: "Send a greeting whenever somebody joins your world.",
    level: "Beginner",
    projectName: "welcome_message",
    steps: [
      "Start with the “when player joins” event. It gives the blocks inside it a playerId.",
      "Put “send message” inside the event, then change the message to whatever you want players to see.",
      "Press Copy code. In a world you can edit, open World Code with F8, paste the code and save it.",
      "Join or rejoin the world to test your greeting.",
    ],
    build: () => [block("onJoin", {}, [block("say", { m: "Welcome to my world!" })])],
  },
  {
    id: "starter-kit",
    title: "Give a starter kit",
    description: "Welcome players with a sword, food and a helpful message.",
    level: "Beginner",
    projectName: "starter_kit",
    steps: [
      "Use “when player joins” so the kit is given to the player who just arrived.",
      "Stack two “give item” blocks inside it. Item names must match bloxd.io exactly, including capital letters.",
      "Add a “send message” block so the player knows what they received.",
      "Copy the script into World Code (F8), then rejoin to test it.",
    ],
    build: () => [block("onJoin", {}, [
      block("give", { i: "Diamond Sword", a: "1" }),
      block("give", { i: "Apple", a: "3" }),
      block("say", { m: "Your starter kit is ready!" }),
    ])],
  },
  {
    id: "spawn-command",
    title: "Make a !spawn chat command",
    description: "Teleport a player when their chat message matches your command.",
    level: "Next step",
    projectName: "spawn_command",
    steps: [
      "The “when player chats” event supplies playerId and chatMessage.",
      "Put “if message is” inside it and keep the value as !spawn.",
      "Put “teleport to” inside the condition and replace 0, 20, 0 with safe coordinates in your world.",
      "Copy to World Code (F8), save, then type !spawn in chat to test it.",
    ],
    build: () => [block("onChat", {}, [
      block("ifChat", { m: "!spawn" }, [block("tp", { x: "0", y: "20", z: "0" })]),
    ])],
  },
  {
    id: "gold-jump-pad",
    title: "Build a Block of Gold jump pad",
    description: "Launch players upward when they jump on a Block of Gold.",
    level: "Next step",
    projectName: "gold_jump_pad",
    steps: [
      "Start with “when player jumps” so the script runs at the right moment.",
      "Add “if block under player is” and use the exact name Block of Gold.",
      "Put “launch by” inside the condition. The middle number controls upward force; start small and test safely.",
      "Copy to World Code (F8), place a Block of Gold in your world and jump on it.",
    ],
    build: () => [block("onJump", {}, [
      block("ifBlockAt", { b: "Block of Gold" }, [block("launch", { x: "0", y: "12", z: "0" })]),
    ])],
  },
];

TUTORIALS.push(
  {
    id: "diamond-trade", title: "Build a diamond trading command", level: "Advanced",
    description: "Combine a chat command, an inventory check and a one-diamond trade.", projectName: "diamond_trade",
    steps: [
      "Start with when player chats and nest if message is !trade inside it.",
      "Inside the command, add if player has item and enter Diamond. The trade only runs when the player has a diamond.",
      "Inside that check, take one Diamond, give one Diamond Sword, then send Trade complete! Keep the take block before the give block.",
      "Copy to World Code (F8). Test !trade with no diamonds, then with one diamond. Each successful trade consumes one diamond.",
      "Challenge: change both the required item and reward. Keep the item check and take-item name identical.",
    ],
    build: () => [block("onChat", {}, [block("ifChat", { m: "!trade" }, [block("ifHas", { i: "Diamond" }, [
      block("removeItem", { i: "Diamond", a: "1" }), block("give", { i: "Diamond Sword", a: "1" }), block("say", { m: "Trade complete!" }),
    ])])])],
  },
  {
    id: "team-rally", title: "Rally everyone with one command", level: "Advanced",
    description: "Use a nested player loop to teleport and equip everyone in the lobby.", projectName: "team_rally",
    steps: [
      "Nest if message is !rally inside when player chats.",
      "Put for every player inside that condition. Its playerId represents each player in turn, not only the person who typed the command.",
      "Inside the loop, teleport to 0, 20, 0, give three Apples, and send Ready for the team challenge! Choose safe coordinates first.",
      "Outside the loop but inside the command, broadcast Team assembled! so the announcement runs once.",
      "Test in World Code (F8) with a friend. This example lets any player rally everyone and gives items on every use; only use it in a trusted test world.",
    ],
    build: () => [block("onChat", {}, [block("ifChat", { m: "!rally" }, [block("forAll", {}, [
      block("tp", { x: "0", y: "20", z: "0" }), block("give", { i: "Apple", a: "3" }), block("say", { m: "Ready for the team challenge!" }),
    ]), block("broadcast", { m: "Team assembled!" })])])],
  },
  {
    id: "staircase-loop", title: "Generate a staircase with a loop", level: "Advanced",
    description: "Use the loop counter in coordinates to build eight rising steps.", projectName: "staircase_loop",
    steps: [
      "Start with when player chats and if message is !stairs. This changes world blocks: use a spare test area.",
      "Nest repeat 8 times inside the command. The counter i runs from 0 to 7.",
      "Inside repeat, set block Stone at x i, y 20 + i, z 0. Number boxes accept expressions, so every repeat places the next step higher.",
      "After repeat, send Staircase ready! Keep that message outside the loop so it appears only once.",
      "Copy to World Code (F8) and type !stairs. Check steps from (0,20,0) to (7,27,0). Challenge: change the base coordinates or material.",
    ],
    build: () => [block("onChat", {}, [block("ifChat", { m: "!stairs" }, [block("repeat", { t: "8" }, [
      block("setBlock", { b: "Stone", x: "i", y: "20 + i", z: "0" }),
    ]), block("say", { m: "Staircase ready!" })])])],
  },
);

export function createTutorialProject(id: string): { name: string; scripts: Node[] } | null {
  const tutorial = TUTORIALS.find((item) => item.id === id);
  if (!tutorial) return null;
  return { name: tutorial.projectName, scripts: tutorial.build() };
}

const CUSTOM_DESCRIPTIONS: Record<string, string> = {
  onJoin: "Runs once when a player joins. Blocks inside can use playerId to affect that player.",
  onChat: "Runs when a player sends a chat message. It supplies playerId and chatMessage.",
  onJump: "Runs when the player jumps. Put movement or condition blocks inside it.",
  say: "Sends a private chat message to playerId. It normally belongs inside an event that supplies playerId.",
  give: "Adds an item to playerId’s inventory. Use the exact bloxd.io item name and a positive amount.",
  tp: "Moves playerId to the x, y and z coordinates you enter. Choose a safe, loaded location.",
  ifChat: "Runs its nested blocks only when chatMessage exactly matches your text.",
  ifBlockAt: "Checks the block directly beneath playerId before running its nested blocks.",
  launch: "Applies an impulse to playerId. The y value pushes upward; negative values push down.",
  setBlock: "Changes one block at exact world coordinates. Block names must match bloxd.io exactly.",
  broadcast: "Sends a chat message to everyone in the lobby.",
  repeat: "Runs the blocks inside it a fixed number of times.",
  forAll: "Runs the nested blocks once for every player currently in the lobby.",
};

const API_DESCRIPTIONS = new Map(API_FUNCTIONS.map(([name, , description]) => [name, description]));
const CALLBACK_PARAMS = new Map(API_CALLBACKS);

export type GuideEntry = {
  nodeId: string;
  title: string;
  description: string;
  placement: string;
  tip: string;
  depth: number;
  fields: { key: string; value: string; help: string }[];
  code: string;
};

function titleFor(node: Node): string {
  if (node.type.startsWith("api_")) return `api.${node.type.slice(4)}()`;
  if (node.type.startsWith("cb_")) return node.type.slice(3);
  return DEF[node.type]?.parts.filter((part): part is string => typeof part === "string").join(" ") || node.type;
}

function fieldHelp(type: string, key: string, kind: "text" | "number"): string {
  if (type.startsWith("api_")) {
    if (/playerId|entityId|lifeformId|eId/i.test(key)) return "A JavaScript expression for an entity ID, often playerId from the surrounding event.";
    return "A raw JavaScript value. Write text in quotes, arrays as [x, y, z], objects as { ... }, and true/false without quotes.";
  }
  if (kind === "number") return "A number, or a JavaScript numeric expression such as a variable name.";
  if (/block|item/i.test(key)) return "Plain text. Use the exact bloxd.io name; the editor adds quotes for you.";
  return "Plain text; the editor adds quotes for you when generating code.";
}

function guideFor(node: Node, depth: number): GuideEntry | null {
  const definition = DEF[node.type];
  if (!definition) return null;
  const apiName = node.type.startsWith("api_") ? node.type.slice(4) : "";
  const callbackName = node.type.startsWith("cb_") ? node.type.slice(3) : "";
  const params = callbackName ? CALLBACK_PARAMS.get(callbackName) : undefined;
  const description = CUSTOM_DESCRIPTIONS[node.type]
    ?? (apiName ? API_DESCRIPTIONS.get(apiName) : undefined)
    ?? (callbackName ? `Runs when bloxd.io calls ${callbackName}.` : undefined)
    ?? "Generates the matching bloxd.io World Code statement.";
  const placement = definition.shape === "hat"
    ? "Keep this event at the top level of the canvas. Snap action blocks underneath it."
    : definition.shape === "c"
      ? "Place this inside an event, then nest the blocks that should run only when its condition or loop applies."
      : "Snap this inside an event or another container block so it runs at the right time.";
  const tip = node.type.startsWith("api_")
    ? "These API inputs are raw JavaScript, not plain text. Check the current values below before copying."
    : params?.length
      ? `This callback provides: ${params.join(", ")}. Use those names in compatible nested API blocks.`
      : definition.shape === "hat"
        ? "Each event should normally appear only once in a script so its callback is not overwritten."
        : "Edit the white input boxes on the block; the guide and generated code update immediately.";
  return {
    nodeId: node.id,
    title: titleFor(node),
    description,
    placement,
    tip,
    depth,
    fields: definition.parts.flatMap((part) => typeof part === "string" ? [] : [{
      key: part.key,
      value: node.values[part.key] ?? "",
      help: fieldHelp(node.type, part.key, part.kind),
    }]),
    code: genList([node]).trim(),
  };
}

export function getGuideEntries(nodes: Node[]): GuideEntry[] {
  const entries: GuideEntry[] = [];
  const visit = (items: Node[], depth: number) => {
    for (const node of items) {
      const entry = guideFor(node, depth);
      if (entry) entries.push(entry);
      if (node.children) visit(node.children, depth + 1);
    }
  };
  visit(nodes, 0);
  return entries;
}
