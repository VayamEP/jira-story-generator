const JIRA_PATTERN = /^[A-Z]{2,10}-[A-Z0-9_]{3,50}$/;

function onStoryGenerated(story) {
  const { jiraName, title } = story;

  console.log(`\n🔍 Validating JIRA name for story: "${title}"`);

  if (!jiraName) {
    console.error("❌ No JIRA name provided for this story.");
    return { valid: false, message: "JIRA name is missing." };
  }

  if (!JIRA_PATTERN.test(jiraName)) {
    console.warn(
      `⚠️  Invalid JIRA name: "${jiraName}"\n` +
      `   Expected format: PROJECT_KEY-SHORT_DESCRIPTION\n` +
      `   Example: REG-VALIDATE_EMAIL_FORMAT`
    );
    return {
      valid: false,
      message: `"${jiraName}" does not match required pattern.`
    };
  }

  console.log(`✅ JIRA name "${jiraName}" is valid.`);
  return { valid: true };
}

module.exports = { onStoryGenerated };