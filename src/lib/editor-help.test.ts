import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { DEF, generate, type Node } from "./blocks";
import { TUTORIALS, createTutorialProject, getGuideEntries } from "./editor-help";

function visit(nodes: Node[], check: (node: Node) => void) {
  for (const node of nodes) {
    check(node);
    if (node.children) visit(node.children, check);
  }
}

describe("block editor tutorials and guides", () => {
  test("all tutorials load known blocks and generate runnable script shapes", () => {
    assert.equal(TUTORIALS.length, 7);
    for (const tutorial of TUTORIALS) {
      const project = createTutorialProject(tutorial.id);
      assert.ok(project, tutorial.id);
      visit(project.scripts, (node) => assert.ok(DEF[node.type], `${tutorial.id}: ${node.type}`));
      const code = generate(project.scripts);
      assert.ok(code.includes("/* This code is made by BloxdStudio."));
      assert.ok(code.length > 100, tutorial.id);
    }
  });

  test("welcome tutorial generates the exact greeting inside the join callback", () => {
    const project = createTutorialProject("welcome-message");
    assert.ok(project);
    const code = generate(project.scripts);
    assert.ok(code.includes("onPlayerJoin = (playerId)"));
    assert.ok(code.includes('api.sendMessage(playerId, "Welcome to my world!");'));
  });

  test("spawn tutorial keeps the !spawn condition and safe default coordinates", () => {
    const project = createTutorialProject("spawn-command");
    assert.ok(project);
    const code = generate(project.scripts);
    assert.ok(code.includes('if (chatMessage === "!spawn")'));
    assert.ok(code.includes("api.setPosition(playerId, 0, 20, 0);"));
  });

  test("guides reflect the actual block values on the canvas", () => {
    const project = createTutorialProject("welcome-message");
    assert.ok(project);
    const guides = getGuideEntries(project.scripts);
    const message = guides.find((entry) => entry.fields.some((field) => field.key === "m") && entry.code.startsWith("api.sendMessage"));
    assert.ok(message);
    assert.equal(message.fields.find((field) => field.key === "m")?.value, "Welcome to my world!");
    assert.ok(message.description.includes("private chat message"));
  });

  test("gold jump tutorial uses the exact bloxd.io block name", () => {
    const project = createTutorialProject("gold-jump-pad");
    assert.ok(project);
    const code = generate(project.scripts);
    assert.ok(code.includes('"Block of Gold"'));
    assert.ok(!code.includes('"Gold Block"'));
  });
  test("advanced trading checks inventory before consuming and rewarding", () => {
    const code = generate(createTutorialProject("diamond-trade")!.scripts);
    assert.ok(code.includes('if (api.hasItem(playerId, "Diamond"))'));
    assert.ok(code.indexOf('api.removeItemName') < code.indexOf('api.giveItem'));
  });
  test("rally loops over lobby players and announces once after the loop", () => {
    const code = generate(createTutorialProject("team-rally")!.scripts);
    assert.ok(code.includes('for (const playerId of api.getPlayerIds())'));
    assert.equal(code.split('api.broadcastMessage').length, 2);
  });
  test("staircase places eight steps using the loop counter", () => {
    const code = generate(createTutorialProject("staircase-loop")!.scripts);
    assert.ok(code.includes('i < 8'));
    assert.ok(code.includes('api.setBlock(i, 20 + i, 0, "Stone")'));
  });
});
