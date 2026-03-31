#!/usr/bin/env node

/**
 * MCP Server Registry Summary
 * 
 * Generates a summary of all servers in the registry
 */

const fs = require('fs');
const path = require('path');

function summary() {
  const registryPath = path.join(__dirname, '..', 'registry.json');
  const registry = JSON.parse(fs.readFileSync(registryPath, 'utf8'));

  console.log('\n' + '='.repeat(60));
  console.log('📊 100 FREE MCP SERVERS - SUMMARY');
  console.log('='.repeat(60) + '\n');

  console.log(`Total Servers: ${registry.servers.length}`);
  console.log(`Last Updated: ${registry.lastUpdated}`);
  console.log(`Version: ${registry.version}\n`);

  // Category breakdown
  console.log('📁 CATEGORY BREAKDOWN:');
  console.log('-'.repeat(40));
  
  const categoryCount = {};
  const authRequired = {};
  
  registry.servers.forEach(server => {
    categoryCount[server.category] = (categoryCount[server.category] || 0) + 1;
    authRequired[server.category] = (authRequired[server.category] || { auth: 0, noAuth: 0 });
    if (server.requiresAuth) {
      authRequired[server.category].auth++;
    } else {
      authRequired[server.category].noAuth++;
    }
  });

  Object.entries(categoryCount).forEach(([category, count]) => {
    const catInfo = registry.categories.find(c => c.id === category);
    const catName = catInfo ? catInfo.name : category;
    const authInfo = authRequired[category];
    console.log(`   ${catName}: ${count} (${authInfo.auth} require auth, ${authInfo.noAuth} free)`);
  });

  // Auth breakdown
  const totalAuth = registry.servers.filter(s => s.requiresAuth).length;
  const totalNoAuth = registry.servers.filter(s => !s.requiresAuth).length;
  
  console.log('\n🔐 AUTHENTICATION:');
  console.log('-'.repeat(40));
  console.log(`   Requires Auth: ${totalAuth}`);
  console.log(`   No Auth Needed: ${totalNoAuth}`);

  // Status breakdown
  const statusCount = {};
  registry.servers.forEach(server => {
    statusCount[server.status] = (statusCount[server.status] || 0) + 1;
  });

  console.log('\n📈 STATUS:');
  console.log('-'.repeat(40));
  Object.entries(statusCount).forEach(([status, count]) => {
    const icon = status === 'active' ? '✅' : status === 'deprecated' ? '⚠️' : '❌';
    console.log(`   ${icon} ${status}: ${count}`);
  });

  console.log('\n' + '='.repeat(60));
  console.log('🔗 Repository: https://github.com/MustafaYamin/100-free-mcp-servers');
  console.log('='.repeat(60) + '\n');
}

summary();
