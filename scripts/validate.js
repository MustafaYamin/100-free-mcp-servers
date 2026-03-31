#!/usr/bin/env node

/**
 * MCP Server Registry Validator
 * 
 * Validates the registry.json file for:
 * - Correct JSON structure
 * - Unique server IDs
 * - Valid categories
 * - Required fields present
 * - No duplicate entries
 */

const fs = require('fs');
const path = require('path');

const VALID_CATEGORIES = [
  'development',
  'databases',
  'web-search',
  'file-system',
  'automation',
  'communication',
  'cloud',
  'data-analytics',
  'media-design',
  'security'
];

const VALID_STATUSES = ['active', 'deprecated', 'discontinued'];

const REQUIRED_FIELDS = [
  'id',
  'name',
  'description',
  'category',
  'install',
  'status',
  'requiresAuth'
];

function validate() {
  const registryPath = path.join(__dirname, '..', 'registry.json');
  
  if (!fs.existsSync(registryPath)) {
    console.error('❌ registry.json not found!');
    process.exit(1);
  }

  let registry;
  try {
    const content = fs.readFileSync(registryPath, 'utf8');
    registry = JSON.parse(content);
  } catch (error) {
    console.error('❌ Invalid JSON:', error.message);
    process.exit(1);
  }

  const errors = [];
  const warnings = [];

  // Check root structure
  if (!registry.servers || !Array.isArray(registry.servers)) {
    errors.push('Missing or invalid "servers" array');
  } else {
    const ids = new Set();
    const names = new Set();

    registry.servers.forEach((server, index) => {
      const prefix = `Server [${server.id || index}]`;

      // Check required fields
      REQUIRED_FIELDS.forEach(field => {
        if (server[field] === undefined) {
          errors.push(`${prefix}: Missing required field "${field}"`);
        }
      });

      // Check unique ID
      if (server.id !== undefined) {
        if (ids.has(server.id)) {
          errors.push(`${prefix}: Duplicate ID "${server.id}"`);
        }
        ids.add(server.id);
      }

      // Check unique name
      if (server.name) {
        if (names.has(server.name.toLowerCase())) {
          warnings.push(`${prefix}: Duplicate name "${server.name}"`);
        }
        names.add(server.name.toLowerCase());
      }

      // Check category
      if (server.category && !VALID_CATEGORIES.includes(server.category)) {
        errors.push(`${prefix}: Invalid category "${server.category}"`);
      }

      // Check status
      if (server.status && !VALID_STATUSES.includes(server.status)) {
        errors.push(`${prefix}: Invalid status "${server.status}"`);
      }

      // Check description length
      if (server.description && server.description.length > 100) {
        warnings.push(`${prefix}: Description exceeds 100 characters`);
      }

      // Check install command format
      if (server.install && !server.install.startsWith('npx') && !server.install.startsWith('docker')) {
        warnings.push(`${prefix}: Install command should typically start with "npx" or "docker"`);
      }
    });

    // Check total count
    console.log(`\n📊 Statistics:`);
    console.log(`   Total servers: ${registry.servers.length}`);
    console.log(`   Target: 100`);
    
    // Category breakdown
    const categoryCount = {};
    registry.servers.forEach(server => {
      categoryCount[server.category] = (categoryCount[server.category] || 0) + 1;
    });
    
    console.log(`\n📁 By Category:`);
    Object.entries(categoryCount).sort((a, b) => b[1] - a[1]).forEach(([cat, count]) => {
      console.log(`   ${cat}: ${count}`);
    });
  }

  // Report results
  console.log('\n' + '='.repeat(50));
  
  if (errors.length === 0 && warnings.length === 0) {
    console.log('✅ Validation passed! No errors or warnings.');
    process.exit(0);
  }

  if (errors.length > 0) {
    console.log(`\n❌ Errors (${errors.length}):`);
    errors.forEach(e => console.log(`   - ${e}`));
  }

  if (warnings.length > 0) {
    console.log(`\n⚠️  Warnings (${warnings.length}):`);
    warnings.forEach(w => console.log(`   - ${w}`));
  }

  process.exit(errors.length > 0 ? 1 : 0);
}

validate();
