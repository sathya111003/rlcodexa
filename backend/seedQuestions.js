// Seeds quiz_questions / coding_questions from the frontend data files
// (aptitude, codingMCQ, databaseSQL, computerFundamentals, codingArena, codingModules).
// Run: node seedQuestions.js  (from backend/)
const path = require('path');
const fs = require('fs');
const fsp = fs.promises;
const { pathToFileURL } = require('url');
require('dotenv').config();
const sequelize = require('./config/db');
const { QuizQuestion, CodingQuestion } = require('./models/Question');
const { Op } = require('sequelize');

const DATA_DIR = path.resolve(__dirname, '../frontend/src/data');

const HUB_MCQ = [
  {
    prefix: 'APT',
    files: [
      ['aptitude/numberSystem.js', 'numberSystemModule'],
      ['aptitude/lcmHcf.js', 'lcmHcfModule'],
      ['aptitude/percentage.js', 'percentageModule'],
      ['aptitude/profitLoss.js', 'profitLossModule'],
      ['aptitude/interest.js', 'interestModule'],
      ['aptitude/timeSpeedDistance.js', 'timeSpeedDistanceModule'],
      ['aptitude/timeWork.js', 'timeWorkModule'],
      ['aptitude/ratioProportion.js', 'ratioProportionModule'],
      ['aptitude/average.js', 'averageModule'],
      ['aptitude/dataInterpretation.js', 'dataInterpretationModule'],
      ['aptitude/permutationCombination.js', 'permutationCombinationModule'],
    ],
  },
  {
    prefix: 'CMQ',
    files: [
      ['codingMCQ/dataStructures.js', 'dataStructuresModule'],
      ['codingMCQ/algorithms.js', 'algorithmsModule'],
      ['codingMCQ/oop.js', 'oopModule'],
      ['codingMCQ/dbms.js', 'dbmsModule'],
      ['codingMCQ/os.js', 'osModule'],
      ['codingMCQ/networks.js', 'networksModule'],
      ['codingMCQ/webDev.js', 'webDevModule'],
      ['codingMCQ/progLanguages.js', 'progLanguagesModule'],
      ['codingMCQ/softwareEng.js', 'softwareEngModule'],
      ['codingMCQ/versionControl.js', 'versionControlModule'],
    ],
  },
  {
    prefix: 'DBS',
    files: [
      ['databaseSQL/sqlBasics.js', 'sqlBasicsModule'],
      ['databaseSQL/dataManipulation.js', 'dataManipulationModule'],
      ['databaseSQL/joins.js', 'joinsModule'],
      ['databaseSQL/subqueries.js', 'subqueriesModule'],
      ['databaseSQL/normalization.js', 'normalizationModule'],
      ['databaseSQL/indexes.js', 'indexesModule'],
      ['databaseSQL/advancedSql.js', 'advancedSqlModule'],
    ],
  },
  {
    prefix: 'CF',
    files: [
      ['computerFundamentals/computerHardware.js', 'computerHardwareModule'],
      ['computerFundamentals/operatingSystems.js', 'operatingSystemsModule'],
      ['computerFundamentals/memoryStorage.js', 'memoryStorageModule'],
      ['computerFundamentals/computerNetworks.js', 'computerNetworksModule'],
      ['computerFundamentals/numberSystems.js', 'numberSystemsModule'],
      ['computerFundamentals/computerArchitecture.js', 'computerArchitectureModule'],
      ['computerFundamentals/softwareConcepts.js', 'softwareConceptsModule'],
    ],
  },
];

const ARENA_FILES = [
  ['codingArena/pythonConcepts.js', 'PYTHON'],
  ['codingArena/javaConcepts.js', 'JAVA'],
  ['codingArena/sqlConcepts.js', 'SQL'],
  ['codingArena/javascriptConcepts.js', 'JS'],
  ['codingArena/dsaConcepts.js', 'DSA'],
];

const CODING_LANGUAGES = ['PYTHON', 'JAVA', 'JS', 'SQL', 'DSA'];

async function importLeaf(rel) {
  const abs = path.join(DATA_DIR, rel);
  return import(pathToFileURL(abs).href);
}

async function importWithExts(rel) {
  const abs = path.join(DATA_DIR, rel);
  const src = await fsp.readFile(abs, 'utf8');
  const rewritten = src.replace(/from\s+'(\.[^']+)'/g, (m, p) => `from '${p}.js'`);
  const tmp = abs.replace(/\.js$/, '.seed.mjs');
  await fsp.writeFile(tmp, rewritten, 'utf8');
  try {
    return await import(pathToFileURL(tmp).href);
  } finally {
    await fsp.rm(tmp, { force: true });
  }
}

function collectMcq(module, prefix) {
  const rows = [];
  for (const sub of module.subModules || []) {
    const groups =
      (sub.groups && sub.groups.length)
        ? sub.groups
        : (Array.isArray(sub.questions) && sub.questions.length
          ? [{ id: sub.id, title: sub.title, questions: sub.questions }]
          : []);
    for (const g of groups) {
      (g.questions || []).forEach((q, i) => {
        const options = Array.isArray(q.options) ? q.options : [];
        const ans = options[q.answer] !== undefined ? options[q.answer] : (options[0] || '');
        rows.push({
          assessmentId: `${prefix}-${g.id}`.slice(0, 20),
          questionNo: i + 1,
          question: q.q,
          options,
          answer: String(ans),
          module: String(sub.title || module.title || 'Module 1').slice(0, 50),
          moduleId: String(g.id || sub.id || '').slice(0, 20),
          marks: 1,
        });
      });
    }
  }
  return rows;
}

function collectArenaCoding(concepts, sourceId) {
  const rows = [];
  for (const concept of concepts) {
    for (const topic of concept.topics || []) {
      for (const mod of topic.modules || []) {
        (mod.questions || []).forEach((q) => {
          rows.push({
            assessmentId: `ARENA-${concept.id}`.slice(0, 20),
            title: String(q.title || 'Untitled').slice(0, 200),
            description: q.desc || q.description || '',
            difficulty: q.difficulty || 'Easy',
            language: Object.keys(q.templates || {}).length ? Object.keys(q.templates) : [sourceId.toLowerCase()],
            testCases:
              (Array.isArray(q.testCases) && q.testCases.length)
                ? q.testCases
                : (q.inputExample ? [{ input: q.inputExample, output: q.outputExample || '' }] : []),
            module: String(mod.title || topic.title || concept.title || 'Module 1').slice(0, 50),
            moduleId: String(mod.id || topic.id || '').slice(0, 20),
            marks: 10,
          });
        });
      }
    }
  }
  return rows;
}

function collectCodingModules(modules, sourceId) {
  const rows = [];
  const walk = (node, trail) => {
    if (Array.isArray(node.questions) && node.questions.length) {
      for (const q of node.questions) {
        rows.push({
          assessmentId: `CODING-${sourceId}`.slice(0, 20),
          title: String(q.title || 'Untitled').slice(0, 200),
          description: q.desc || q.description || '',
          difficulty: q.difficulty || 'Easy',
          language: Object.keys(q.templates || {}).length ? Object.keys(q.templates) : [sourceId.toLowerCase()],
          testCases:
            (Array.isArray(q.testCases) && q.testCases.length)
              ? q.testCases
              : (q.inputExample ? [{ input: q.inputExample, output: q.outputExample || '' }] : []),
          module: String(trail[trail.length - 1] || 'Module 1').slice(0, 50),
          moduleId: String(node.id || '').slice(0, 20),
          marks: 10,
        });
      }
      return;
    }
    for (const child of node.subModules || []) {
      walk(child, [...trail, child.title]);
    }
  };
  for (const m of modules) walk(m, [m.title]);
  return rows;
}

async function seedQuestions() {
  try {
    const dryRun = process.env.DRY_RUN === '1';
    if (!dryRun) {
      console.log('🔌 Connecting to MySQL...');
      await sequelize.authenticate();
      console.log('✅ Connected.\n');
    }
    console.log('📥 Collecting questions from frontend data...\n');

    const quizRows = [];

    for (const hub of HUB_MCQ) {
      for (const [rel, exportName] of hub.files) {
        const mod = await importLeaf(rel);
        const module = mod[exportName];
        if (!module) throw new Error(`Missing export ${exportName} in ${rel}`);
        const rows = collectMcq(module, hub.prefix);
        console.log(`   ${rel}: ${rows.length} MCQ questions`);
        quizRows.push(...rows);
      }
    }

    const codingRows = [];

    for (const [rel, sourceId] of ARENA_FILES) {
      const mod = await importLeaf(rel);
      const concepts = mod.default || [];
      const rows = collectArenaCoding(concepts, sourceId);
      console.log(`   ${rel}: ${rows.length} coding questions`);
      codingRows.push(...rows);
    }

    const codingMod = await importWithExts('codingModules.js');
    for (const sourceId of CODING_LANGUAGES) {
      const modules = codingMod[`${sourceId}_MODULES`];
      if (!modules) {
        console.log(`   codingModules.js: SKIP ${sourceId} (no export)`);
        continue;
      }
      const rows = collectCodingModules(modules, sourceId);
      console.log(`   codingModules.js (${sourceId}): ${rows.length} coding questions`);
      codingRows.push(...rows);
    }

    const javaFull = await importLeaf('javaModules.js');
    const javaFullRows = collectCodingModules(javaFull.JAVA_MODULES, 'JAVA');
    console.log(`   javaModules.js: ${javaFullRows.length} coding questions`);
    codingRows.push(...javaFullRows);

    const quizAssessmentIds = [...new Set(quizRows.map((r) => r.assessmentId))];
    const codingAssessmentIds = [...new Set(codingRows.map((r) => r.assessmentId))];

    codingRows.forEach((r, i) => {
      r.codingQuestionId = 'CQSEED' + String(i + 1).padStart(5, '0');
    });

    if (dryRun) {
      console.log(`\n📦 DRY RUN — would seed ${quizRows.length} quiz and ${codingRows.length} coding questions.`);
      process.exit(0);
    }

    const transaction = await sequelize.transaction();
    try {
      await QuizQuestion.destroy({ where: { assessmentId: { [Op.in]: quizAssessmentIds } }, transaction });
      await CodingQuestion.destroy({ where: { codingQuestionId: { [Op.startsWith]: 'CQSEED' } }, transaction });
      await CodingQuestion.destroy({ where: { assessmentId: { [Op.in]: codingAssessmentIds } }, transaction });

      await QuizQuestion.bulkCreate(quizRows, { transaction });
      await CodingQuestion.bulkCreate(codingRows, { transaction });

      await transaction.commit();
    } catch (err) {
      await transaction.rollback();
      throw err;
    }

    console.log('\n📦 Seeded:');
    const quizCounts = {};
    quizRows.forEach((r) => { quizCounts[r.assessmentId] = (quizCounts[r.assessmentId] || 0) + 1; });
    const codingCounts = {};
    codingRows.forEach((r) => { codingCounts[r.assessmentId] = (codingCounts[r.assessmentId] || 0) + 1; });
    Object.entries(quizCounts).forEach(([id, n]) => console.log(`   Quiz      ${id} (${n})`));
    Object.entries(codingCounts).forEach(([id, n]) => console.log(`   Coding    ${id} (${n})`));
    console.log(`\n✅ Seeded ${quizRows.length} quiz questions and ${codingRows.length} coding questions.`);

    await sequelize.close();
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err);
    setTimeout(() => process.exit(1), 5000);
    try { await sequelize.close(); } catch {}
    process.exit(1);
  }
}

seedQuestions();
